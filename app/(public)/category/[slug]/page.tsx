import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const revalidate = 60;

export async function generateStaticParams() {
  const cats = await prisma.category.findMany();
  return cats.map((c) => ({ slug: c.slug }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = await prisma.category.findUnique({
    where: { slug },
    include: {
      posts: {
        where: { published: true },
        include: { author: true, postTags: { include: { tag: true } } },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!category) notFound();

  return (
    <div className="container py-12">
      <h1 className="text-4xl font-bold mb-4">{category.name}</h1>
      <p className="text-muted-foreground mb-12">
        {category.posts.length} post{category.posts.length !== 1 ? "s" : ""} in this category
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {category.posts.map((post) => (
          <Link key={post.id} href={`/blog/${post.slug}`}>
            <Card className="h-full overflow-hidden group">
              <div className="aspect-video relative bg-muted">
                {post.featuredImage ? (
                  <Image
                    src={post.featuredImage}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-4xl text-muted-foreground">
                    {post.title.charAt(0)}
                  </div>
                )}
              </div>
              <CardHeader>
                <div className="flex gap-2 flex-wrap">
                  {post.postTags.slice(0, 2).map((pt) => (
                    <Badge key={pt.tagId} variant="outline" className="text-xs">
                      {pt.tag.name}
                    </Badge>
                  ))}
                </div>
                <h2 className="font-semibold group-hover:text-primary transition-colors line-clamp-2">
                  {post.title}
                </h2>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {post.excerpt}
                </p>
              </CardHeader>
              <CardFooter className="text-sm text-muted-foreground">
                {post.author.name} · {post.readTime || 1} min read
              </CardFooter>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
