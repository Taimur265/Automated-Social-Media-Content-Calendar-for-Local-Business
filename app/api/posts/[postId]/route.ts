import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs';
import { prisma } from '@/lib/prisma';

export async function PATCH(
  req: Request,
  { params }: { params: { postId: string } }
) {
  try {
    const { userId } = auth();

    if (!userId) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    const body = await req.json();
    const { caption, hashtags, imageUrl, status } = body;

    // Verify post belongs to user
    const user = await prisma.user.findUnique({
      where: { clerkId: userId }
    });

    if (!user) {
      return new NextResponse('User not found', { status: 404 });
    }

    const post = await prisma.post.findFirst({
      where: {
        id: params.postId,
        userId: user.id
      }
    });

    if (!post) {
      return new NextResponse('Post not found', { status: 404 });
    }

    // Update post
    const updatedPost = await prisma.post.update({
      where: { id: params.postId },
      data: {
        caption,
        hashtags,
        imageUrl,
        status,
        isEdited: true,
      },
    });

    return NextResponse.json(updatedPost);
  } catch (error) {
    console.error('Post update error:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: { postId: string } }
) {
  try {
    const { userId } = auth();

    if (!userId) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { clerkId: userId }
    });

    if (!user) {
      return new NextResponse('User not found', { status: 404 });
    }

    await prisma.post.deleteMany({
      where: {
        id: params.postId,
        userId: user.id
      }
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Post delete error:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
