import { prisma } from "./db";

export interface PostMeta {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  tags: string[];
  category?: string;
  categorySlug?: string;
  featuredImage?: string | null;
  featured?: boolean;
  readTime?: number | null;
  views?: number;
  authorName?: string;
  authorSlug?: string;
}

export interface Post extends PostMeta {
  content: string;
}

export async function getAllPosts(opts?: {
  category?: string;
  tag?: string;
  sort?: "latest" | "popular" | "featured";
  limit?: number;
  offset?: number;
}): Promise<PostMeta[]> {
  const where: Record<string, unknown> = { published: true };
  if (opts?.category) {
    where.category = { slug: opts.category };
  }
  if (opts?.tag) {
    where.postTags = { some: { tag: { slug: opts.tag } } };
  }

  const orderBy =
    opts?.sort === "popular"
      ? { views: "desc" as const }
      : opts?.sort === "featured"
        ? [{ featured: "desc" as const }, { createdAt: "desc" as const }]
        : { createdAt: "desc" as const };

  const posts = await prisma.post.findMany({
    where,
    orderBy,
    take: opts?.limit ?? 50,
    skip: opts?.offset ?? 0,
    include: {
      category: true,
      postTags: { include: { tag: true } },
      author: true,
    },
  });

  return posts.map((p) => ({
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt || "",
    date: p.createdAt.toISOString().split("T")[0],
    tags: p.postTags.map((pt) => pt.tag.name),
    category: p.category?.name,
    categorySlug: p.category?.slug,
    featuredImage: p.featuredImage,
    featured: p.featured,
    readTime: p.readTime,
    views: p.views,
    authorName: p.author.name,
    authorSlug: p.author.id,
  }));
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const post = await prisma.post.findUnique({
    where: { slug, published: true },
    include: {
      category: true,
      postTags: { include: { tag: true } },
      author: true,
    },
  });

  if (!post) return null;

  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt || "",
    date: post.createdAt.toISOString().split("T")[0],
    tags: post.postTags.map((pt) => pt.tag.name),
    category: post.category?.name,
    categorySlug: post.category?.slug,
    featuredImage: post.featuredImage,
    featured: post.featured,
    readTime: post.readTime,
    views: post.views,
    authorName: post.author.name,
    authorSlug: post.author.id,
    content: post.content,
  };
}

export async function getFeaturedPost(): Promise<PostMeta | null> {
  const post = await prisma.post.findFirst({
    where: { published: true, featured: true },
    orderBy: { createdAt: "desc" },
    include: {
      category: true,
      postTags: { include: { tag: true } },
      author: true,
    },
  });
  if (!post) return null;
  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt || "",
    date: post.createdAt.toISOString().split("T")[0],
    tags: post.postTags.map((pt) => pt.tag.name),
    category: post.category?.name,
    categorySlug: post.category?.slug,
    featuredImage: post.featuredImage,
    featured: post.featured,
    readTime: post.readTime,
    views: post.views,
    authorName: post.author.name,
    authorSlug: post.author.id,
  };
}

export async function getCategories(): Promise<{ name: string; slug: string; count: number }[]> {
  try {
    if (!prisma?.category) return [];
    const cats = await prisma.category.findMany({
      include: { _count: { select: { posts: true } } },
    });
    return cats.map((c) => ({ name: c.name, slug: c.slug, count: c._count.posts }));
  } catch (e) {
    console.error("getCategories error:", e);
    return [];
  }
}

export async function getAllTags(): Promise<string[]> {
  const tags = await prisma.tag.findMany({ orderBy: { name: "asc" } });
  return tags.map((t) => t.name);
}
