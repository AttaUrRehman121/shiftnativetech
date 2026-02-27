import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug, getAllPosts } from "@/lib/blog";
import { extractHeadingsFromHtml } from "@/lib/mdx";
import { contentToHtml } from "@/lib/editorjs";
import { sanitizeHtml } from "@/lib/sanitize";
import ReadingProgress from "@/components/blog/ReadingProgress";
import TableOfContents from "@/components/blog/TableOfContents";
import TrackPageView from "@/components/blog/TrackPageView";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import CommentsSection from "@/components/blog/CommentsSection";
import { Eye, MessageCircle } from "lucide-react";
import ShareButton from "@/components/blog/ShareButton";

export const revalidate = 60;

export async function generateStaticParams() {
  const posts = await getAllPosts({ limit: 100 });
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return null;
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) notFound();

  const htmlContent = contentToHtml(post.content);
  const sanitizedContent = sanitizeHtml(htmlContent);
  const headings = extractHeadingsFromHtml(sanitizedContent);

  const related = await getAllPosts({
    limit: 3,
    category: post.categorySlug,
  });
  const relatedPosts = related.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <TrackPageView path={`/blog/${slug}`} />
      <ReadingProgress />
      <article className="container max-w-4xl px-4 py-16">
        <header className="mb-12">
          <Link href="/blog" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6">
            ← All Stories
          </Link>
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.map((tag) => (
              <Link key={tag} href="/blog">
                <Badge variant="secondary" className="font-normal">{tag}</Badge>
              </Link>
            ))}
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            {post.title}
          </h1>
          {post.excerpt && (
            <p className="text-lg text-muted-foreground mb-6">{post.excerpt}</p>
          )}
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <Link href={`/author/${post.authorSlug}`} className="flex items-center gap-3 hover:opacity-80">
              <Avatar className="h-10 w-10">
                <AvatarFallback className="bg-primary/20 text-primary">{post.authorName?.charAt(0) || "?"}</AvatarFallback>
              </Avatar>
              <div>
                <span className="font-medium">{post.authorName}</span>
                <span className="text-muted-foreground ml-2">
                  {new Date(post.date).toLocaleDateString("en-US")} · {post.readTime || 1} min read
                </span>
              </div>
            </Link>
            <div className="flex items-center gap-4 text-muted-foreground ml-auto">
              <span className="flex items-center gap-1"><Eye className="h-4 w-4" /> {post.views ?? 0}</span>
              <span className="flex items-center gap-1"><MessageCircle className="h-4 w-4" /> 0</span>
            </div>
          </div>
          {post.featuredImage && (post.featuredImage.startsWith("/") || post.featuredImage.startsWith("http://") || post.featuredImage.startsWith("https://")) && (
            <div className="mt-10 aspect-video relative rounded-xl overflow-hidden bg-muted shadow-lg">
              <Image
                src={post.featuredImage}
                alt={post.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          )}
        </header>

        <div className="grid lg:grid-cols-[1fr_200px] gap-12">
          <div className="min-w-0">
            <div
              className="prose prose-lg dark:prose-invert max-w-none
                prose-headings:scroll-mt-24
                prose-p:leading-8 prose-p:max-w-[65ch]
                prose-h2:mt-12 prose-h2:mb-4
                prose-img:rounded-xl prose-img:shadow-md
                prose-a:text-primary prose-a:no-underline hover:prose-a:underline"
            >
              <div
                dangerouslySetInnerHTML={{ __html: sanitizedContent }}
                className="blog-html-content"
              />
            </div>

            {/* Author bio */}
            <div className="mt-16 p-6 rounded-xl border bg-muted/30 flex flex-wrap items-center gap-4">
              <Avatar className="h-14 w-14">
                <AvatarFallback className="bg-primary/20 text-primary text-lg">{post.authorName?.charAt(0) || "?"}</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="font-semibold">{post.authorName}</p>
                <p className="text-sm text-muted-foreground mt-0.5">
                  Stories on software, AI, and growth for non-technical founders.
                </p>
              </div>
              <ShareButton />
            </div>

            <div className="mt-16 p-8 rounded-xl border bg-muted/30">
              <h3 className="text-xl font-semibold mb-2">
                Need help building this for your business?
              </h3>
              <p className="text-muted-foreground mb-4">
                Let&apos;s talk. No technical jargon—just outcomes.
              </p>
              <Link href="/work-with-us">
                <Button>Work With Us</Button>
              </Link>
            </div>

            <CommentsSection postSlug={slug} />

            {relatedPosts.length > 0 && (
              <div className="mt-20">
                <h2 className="text-2xl font-bold mb-8">Related Stories</h2>
                <div className="grid sm:grid-cols-3 gap-6">
                  {relatedPosts.map((p) => (
                    <Link key={p.slug} href={`/blog/${p.slug}`} className="group">
                      <div className="rounded-xl overflow-hidden border shadow-sm hover:shadow-md transition-all">
                        <div className="aspect-video relative bg-muted">
                          {p.featuredImage && (p.featuredImage.startsWith("/") || p.featuredImage.startsWith("http://") || p.featuredImage.startsWith("https://")) ? (
                            <Image src={p.featuredImage} alt={p.title} fill className="object-cover group-hover:scale-105 transition-transform" />
                          ) : (
                            <div className="absolute inset-0 flex items-center justify-center text-3xl font-bold text-muted-foreground/40">{p.title.charAt(0)}</div>
                          )}
                        </div>
                        <div className="p-4">
                          <p className="text-xs text-muted-foreground">{p.tags[0] || "Blog"} · {p.readTime || 1} min read</p>
                          <h3 className="font-semibold mt-1 group-hover:text-primary transition-colors line-clamp-2">{p.title}</h3>
                          <div className="flex items-center gap-2 mt-2">
                            <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-xs text-primary">{p.authorName?.charAt(0)}</div>
                            <span className="text-sm text-muted-foreground">{p.authorName}</span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="hidden lg:block">
            <TableOfContents headings={headings} />
          </aside>
        </div>
      </article>
    </>
  );
}
