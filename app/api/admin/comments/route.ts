import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: Request) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const postId = searchParams.get("postId");
  const status = searchParams.get("status"); // "approved" | "pending" | "all"

  const where: { postId?: string; approved?: boolean } = {};
  if (postId) where.postId = postId;
  if (status === "approved") where.approved = true;
  else if (status === "pending") where.approved = false;

  const comments = await prisma.comment.findMany({
    where,
    include: { post: { select: { title: true, slug: true } } },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(comments);
}
