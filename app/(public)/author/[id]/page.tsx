import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export const revalidate = 60;

export default async function AuthorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const author = await prisma.user.findUnique({
    where: { id },
    include: {
      posts: {
        where: { published: true },
        include: { postTags: { include: { tag: true } } },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!author) notFound();

  return (
    <div className="container py-12">
      <div className="flex items-center gap-6 mb-12">
        <Avatar className="h-24 w-24">
          <AvatarFallback className="text-2xl">{author.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-3xl font-bold">{author.name}</h1>
          <p className="text-muted-foreground">{author.email}</p>
          <p className="text-sm text-muted-foreground mt-2">
            {author.posts.length} post{author.posts.length !== 1 ? "s" : ""}
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {author.posts.map((post) => (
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
                {post.readTime || 1} min read
              </CardFooter>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
