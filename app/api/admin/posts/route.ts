import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const posts = await prisma.post.findMany({
    include: {
      author: { select: { name: true } },
      category: { select: { name: true, slug: true } },
      postTags: { include: { tag: true } },
    },
    orderBy: { updatedAt: "desc" },
  });
  return NextResponse.json(posts);
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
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

    if (!title || !slug || !content) {
      return NextResponse.json(
        { error: "Title, slug, and content are required" },
        { status: 400 }
      );
    }

    const existing = await prisma.post.findUnique({ where: { slug } });
    if (existing) {
      return NextResponse.json(
        { error: "A post with this slug already exists" },
        { status: 400 }
      );
    }

    const tagNames = Array.isArray(tags) ? tags : typeof tags === "string" ? tags.split(",").map((t: string) => t.trim()).filter(Boolean) : [];
    const tagIds: string[] = [];
    for (const name of tagNames) {
      const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      const tag = await prisma.tag.upsert({
        where: { slug },
        update: {},
        create: { name, slug },
      });
      tagIds.push(tag.id);
    }

    const wordCount = (content.replace(/<[^>]*>/g, "").match(/\S+/g) || []).length;
    const readTime = Math.ceil(wordCount / 200);

    const post = await prisma.post.create({
      data: {
        title,
        excerpt: excerpt || null,
        content,
        slug,
        featuredImage: featuredImage || null,
        featured: !!featured,
        published: !!published,
        readTime,
        authorId: session.user.id,
        categoryId: categoryId || null,
        postTags: {
          create: tagIds.map((tagId) => ({ tagId })),
        },
      },
    });

    return NextResponse.json(post);
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Failed to create post" }, { status: 500 });
  }
}
