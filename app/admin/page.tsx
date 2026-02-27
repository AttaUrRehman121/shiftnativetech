import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/db";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText, Eye, Users, Mail } from "lucide-react";

export default async function AdminDashboardPage() {
  const session = await auth();
  if (!session) redirect("/admin/login");

  const [postCount, draftCount, viewsResult, subscriberCount, leadCount, recentPosts] = await Promise.all([
    prisma.post.count({ where: { published: true } }),
    prisma.post.count({ where: { published: false } }),
    prisma.post.aggregate({ _sum: { views: true } }),
    prisma.subscriber.count(),
    prisma.lead.count(),
    prisma.post.findMany({
      take: 5,
      orderBy: { updatedAt: "desc" },
      include: { author: { select: { name: true } } },
    }),
  ]);
  const totalViews = viewsResult._sum?.views ?? 0;

  const stats = [
    { label: "Total Posts", value: postCount, sub: `${draftCount} drafts`, icon: FileText },
    { label: "Total Views", value: totalViews.toLocaleString(), sub: "All posts", icon: Eye },
    { label: "Comments", value: 0, sub: "Moderate", icon: Users },
    { label: "Subscribers", value: subscriberCount, sub: "Newsletter", icon: Mail },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome back. Here&apos;s what&apos;s happening with your blog.</p>
        </div>
        <Button asChild>
          <Link href="/admin/posts/new">+ New Post</Link>
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="bg-muted/30 border shadow-sm">
              <CardHeader className="flex flex-row items-start justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.label}
                </CardTitle>
                <Icon className="h-5 w-5 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1">{stat.sub}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Recent Posts</CardTitle>
            <CardDescription>Your latest blog posts</CardDescription>
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link href="/admin/posts">View all</Link>
          </Button>
        </CardHeader>
        <CardContent>
          {recentPosts.length === 0 ? (
            <div className="py-12 text-center text-muted-foreground">
              No posts yet. Create your first post to get started.
            </div>
          ) : (
            <div className="divide-y">
              {recentPosts.map((post) => (
                <Link
                  key={post.id}
                  href={`/admin/posts/${post.id}/edit`}
                  className="flex items-center gap-4 py-4 hover:bg-muted/50 transition-colors -mx-2 px-2 rounded-lg"
                >
                  <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 bg-muted">
                    {post.featuredImage && (post.featuredImage.startsWith("/") || post.featuredImage.startsWith("http://") || post.featuredImage.startsWith("https://")) ? (
                      <Image
                        src={post.featuredImage}
                        alt={post.title}
                        width={64}
                        height={64}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-xl font-bold text-muted-foreground/50">
                        {post.title.charAt(0)}
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold truncate">{post.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {post.author.name} · {new Date(post.updatedAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-sm text-muted-foreground flex items-center gap-1">
                      <Eye className="h-4 w-4" /> {post.views}
                    </span>
                    <Badge variant={post.published ? "default" : "secondary"}>
                      {post.published ? "Published" : "Draft"}
                    </Badge>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
