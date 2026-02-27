import Link from "next/link";
import Image from "next/image";
import { getAllPosts, getCategories, getAllTags } from "@/lib/blog";
import BlogHub from "@/components/blog/BlogHub";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const revalidate = 60;

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; sort?: string }>;
}) {
  const params = await searchParams;
  const category = params.category;
  const sort = (params.sort || "latest") as "latest" | "popular" | "featured";

  const [posts, categories, allTags] = await Promise.all([
    getAllPosts({
      category: category || undefined,
      sort,
      limit: 24,
    }),
    getCategories(),
    getAllTags(),
  ]);

  return (
    <div className="container py-16">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Blog</h1>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Practical guides on software, AI, and growth for non-technical founders.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mb-10">
        <div className="flex flex-wrap gap-2">
          <Link href={sort !== "latest" ? `/blog?sort=${sort}` : "/blog"}>
            <Badge variant={!category ? "default" : "secondary"} className="px-3 py-1">
              All
            </Badge>
          </Link>
          {categories.map((cat) => {
            const url = `/blog?category=${cat.slug}${sort !== "latest" ? `&sort=${sort}` : ""}`;
            return (
              <Link key={cat.slug} href={url}>
                <Badge
                  variant={category === cat.slug ? "default" : "secondary"}
                  className="px-3 py-1"
                >
                  {cat.name}
                </Badge>
              </Link>
            );
          })}
        </div>
        <div className="flex gap-2">
          <Link href={category ? `/blog?category=${category}&sort=latest` : "/blog?sort=latest"}>
            <Badge variant={sort === "latest" ? "default" : "outline"} className="px-3 py-1">
              Latest
            </Badge>
          </Link>
          <Link href={category ? `/blog?category=${category}&sort=popular` : "/blog?sort=popular"}>
            <Badge variant={sort === "popular" ? "default" : "outline"} className="px-3 py-1">
              Popular
            </Badge>
          </Link>
          <Link href={category ? `/blog?category=${category}&sort=featured` : "/blog?sort=featured"}>
            <Badge variant={sort === "featured" ? "default" : "outline"} className="px-3 py-1">
              Featured
            </Badge>
          </Link>
        </div>
      </div>

      <BlogHub posts={posts} allTags={allTags} />

      {posts.length === 0 && (
        <div className="text-center py-16 text-muted-foreground">
          No posts yet. Check back soon.
        </div>
      )}
    </div>
  );
}
