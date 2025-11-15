import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const { userId } = auth();

    if (!userId) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    const body = await req.json();
    const { niche, businessName, location, services, brandTone, colorTheme } = body;

    // Create or update user
    const user = await prisma.user.upsert({
      where: { clerkId: userId },
      update: {},
      create: {
        clerkId: userId,
        email: '', // Will be updated from Clerk webhook
      },
    });

    // Create business profile
    const profile = await prisma.businessProfile.upsert({
      where: { userId: user.id },
      update: {
        niche,
        businessName,
        location,
        services,
        brandTone,
        colorTheme,
      },
      create: {
        userId: user.id,
        niche,
        businessName,
        location,
        services,
        brandTone,
        colorTheme,
      },
    });

    return NextResponse.json({ success: true, profile });
  } catch (error) {
    console.error('Onboarding error:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
