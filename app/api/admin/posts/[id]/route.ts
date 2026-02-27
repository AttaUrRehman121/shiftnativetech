import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const post = await prisma.post.findUnique({
    where: { id },
    include: {
      author: { select: { name: true } },
      category: { select: { id: true, name: true, slug: true } },
      postTags: { include: { tag: true } },
    },
  });

  if (!post) return NextResponse.json({ error: "Post not found" }, { status: 404 });
  return NextResponse.json(post);
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const { id } = await params;
    const body = await request.json();
    const {
      title,
      excerpt,
      content,
      slug,
      tags,
      categoryId,
      featuredImage,
      featured,
      published,
    } = body;

    const existing = await prisma.post.findUnique({ where: { id } });
    if (!existing) return NextResponse.json({ error: "Post not found" }, { status: 404 });

    const slugConflict = slug && slug !== existing.slug
      ? await prisma.post.findUnique({ where: { slug } })
      : null;
    if (slugConflict) {
      return NextResponse.json(
        { error: "A post with this slug already exists" },
        { status: 400 }
      );
    }

    const tagNames = Array.isArray(tags)
      ? tags
      : typeof tags === "string"
        ? tags.split(",").map((t: string) => t.trim()).filter(Boolean)
        : [];
    const tagIds: string[] = [];
    for (const name of tagNames) {
      const tagSlug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      const tag = await prisma.tag.upsert({
        where: { slug: tagSlug },
        update: {},
        create: { name, slug: tagSlug },
      });
      tagIds.push(tag.id);
    }

    const contentToUse = content ?? existing.content;
    const wordCount = (contentToUse.replace(/<[^>]*>/g, "").match(/\S+/g) || []).length;
    const readTime = Math.ceil(wordCount / 200);

    await prisma.postTag.deleteMany({ where: { postId: id } });
    const post = await prisma.post.update({
      where: { id },
      data: {
        ...(title != null && { title }),
        ...(excerpt != null && { excerpt: excerpt || null }),
        ...(content != null && { content }),
        ...(slug != null && { slug }),
        featuredImage: featuredImage ?? existing.featuredImage,
        featured: featured ?? existing.featured,
        published: published ?? existing.published,
        readTime,
        categoryId: categoryId || null,
        postTags: {
          create: tagIds.map((tagId) => ({ tagId })),
        },
      },
    });

    return NextResponse.json(post);
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Failed to update post" }, { status: 500 });
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const post = await prisma.post.findUnique({ where: { id } });
  if (!post) return NextResponse.json({ error: "Post not found" }, { status: 404 });

  await prisma.post.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
