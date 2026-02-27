import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const postSlug = searchParams.get("post");
  if (!postSlug) return NextResponse.json({ error: "Missing post" }, { status: 400 });

  const post = await prisma.post.findUnique({ where: { slug: postSlug } });
  if (!post) return NextResponse.json({ comments: [] });

  const comments = await prisma.comment.findMany({
    where: { postId: post.id, approved: true },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({
    comments: comments.map((c) => ({
      id: c.id,
      name: c.name,
      message: c.message,
      createdAt: c.createdAt.toISOString(),
    })),
  });
}

export async function POST(request: Request) {
  try {
    const { postSlug, name, email, message } = await request.json();
    if (!postSlug || !name || !email || !message) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const post = await prisma.post.findUnique({ where: { slug: postSlug } });
    if (!post) return NextResponse.json({ error: "Post not found" }, { status: 404 });

    const comment = await prisma.comment.create({
      data: { postId: post.id, name, email, message, approved: false },
    });

    return NextResponse.json({
      comment: {
        id: comment.id,
        name: comment.name,
        message: comment.message,
        createdAt: comment.createdAt.toISOString(),
      },
    });
  } catch {
    return NextResponse.json({ error: "Failed to post comment" }, { status: 500 });
  }
}
