import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { path, postId, postSlug, referrer } = body;

    if (!path) {
      return NextResponse.json({ error: "Missing path" }, { status: 400 });
    }

    let resolvedPostId = postId;
    if (!resolvedPostId && path.startsWith("/blog/")) {
      const slug = path.replace("/blog/", "").split("?")[0];
      const post = await prisma.post.findUnique({ where: { slug } });
      if (post) {
        resolvedPostId = post.id;
        await prisma.post.update({
          where: { id: post.id },
          data: { views: { increment: 1 } },
        });
      }
    }

    await prisma.pageView.create({
      data: { path, postId: resolvedPostId ?? null, referrer: referrer ?? null },
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
