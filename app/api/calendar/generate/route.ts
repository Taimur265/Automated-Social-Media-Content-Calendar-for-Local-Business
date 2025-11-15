import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs';
import { prisma } from '@/lib/prisma';
import { generate30DayCalendar } from '@/lib/ai/content-generator';

export async function POST(req: Request) {
  try {
    const { userId } = auth();

    if (!userId) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    // Get user from database
    const user = await prisma.user.findUnique({
      where: { clerkId: userId },
      include: { businessProfile: true },
    });

    if (!user || !user.businessProfile) {
      return new NextResponse('Business profile not found', { status: 404 });
    }

    const profile = user.businessProfile;

    // Generate 30-day content calendar using AI
    const generatedPosts = await generate30DayCalendar({
      niche: profile.niche,
      businessName: profile.businessName,
      location: profile.location,
      services: profile.services as string[],
      brandTone: profile.brandTone,
      colorTheme: profile.colorTheme as any,
    });

    // Delete existing draft/scheduled posts for this user
    await prisma.post.deleteMany({
      where: {
        userId: user.id,
        status: {
          in: ['DRAFT', 'SCHEDULED']
        }
      }
    });

    // Save posts to database
    const posts = await Promise.all(
      generatedPosts.map(async (post) => {
        return prisma.post.create({
          data: {
            userId: user.id,
            date: post.date,
            caption: post.caption,
            hashtags: post.hashtags,
            postType: post.postType.toUpperCase().replace(/\s+/g, '_') as any,
            status: 'DRAFT',
          },
        });
      })
    );

    return NextResponse.json({
      success: true,
      posts,
      message: `Generated ${posts.length} posts for the next 30 days`
    });
  } catch (error) {
    console.error('Calendar generation error:', error);
    return new NextResponse('Failed to generate calendar', { status: 500 });
  }
}
