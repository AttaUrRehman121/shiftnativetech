import Link from "next/link";
import Image from "next/image";
import { getFeaturedPost, getAllPosts, getCategories } from "@/lib/blog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import NewsletterSignup from "@/components/home/NewsletterSignup";

export const revalidate = 60;

export default async function HomePage() {
  const [featured, latest, popular, categories] = await Promise.all([
    getFeaturedPost(),
    getAllPosts({ sort: "latest", limit: 6 }),
    getAllPosts({ sort: "popular", limit: 5 }),
    getCategories(),
  ]);

  return (
    <div>
      {/* Hero + Featured - Inkwell style */}
      <section className="bg-muted/50">
        <div className="container py-16 md:py-24">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="order-2 lg:order-1">
              {featured && (
                <>
                  <span className="text-sm font-semibold text-primary">Featured</span>
                  <h1 className="mt-2 text-4xl md:text-5xl font-bold tracking-tight leading-tight">
                    {featured.title}
                  </h1>
                  <p className="mt-6 text-lg text-muted-foreground">
                    {featured.excerpt}
                  </p>
                  <div className="mt-6 flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-sm font-semibold text-primary">
                      {featured.authorName?.charAt(0) || "?"}
                    </div>
                    <div>
                      <p className="font-medium">{featured.authorName}</p>
                      <p className="text-sm text-muted-foreground">
                        {featured.readTime} min read
                      </p>
                    </div>
                  </div>
                  <Link href={`/blog/${featured.slug}`} className="mt-8 inline-flex items-center gap-2">
                    <Button size="lg" className="gap-2">
                      Read Article
                      <span aria-hidden>→</span>
                    </Button>
                  </Link>
                </>
              )}
              {!featured && (
                <>
                  <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
                    Ideas that scale your business
                  </h1>
                  <p className="mt-6 text-lg text-muted-foreground">
                    Practical guides on software, AI, and growth for non-technical founders.
                  </p>
                  <Link href="/blog" className="mt-8 inline-block">
                    <Button size="lg" className="gap-2">Read the blog →</Button>
                  </Link>
                </>
              )}
            </div>
            {featured && (
              <div className="order-1 lg:order-2">
                <Link href={`/blog/${featured.slug}`} className="block rounded-xl overflow-hidden shadow-lg group">
                  <div className="aspect-[4/3] relative bg-muted">
                    {featured.featuredImage && (featured.featuredImage.startsWith("/") || featured.featuredImage.startsWith("http://") || featured.featuredImage.startsWith("https://")) ? (
                      <Image
                        src={featured.featuredImage}
                        alt={featured.title}
                        fill
                        className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-7xl font-bold text-muted-foreground/30">
                        {featured.title.charAt(0)}
                      </div>
                    )}
                  </div>
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Latest Stories - Inkwell style */}
      <section className="container py-16">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <h2 className="text-2xl md:text-3xl font-bold">Latest Stories</h2>
          <Link href="/blog" className="text-primary font-medium hover:underline inline-flex items-center gap-1">
            View all <span>→</span>
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {latest.slice(0, 4).map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group">
              <div className="rounded-xl overflow-hidden bg-card border shadow-sm hover:shadow-md transition-all">
                <div className="aspect-[3/4] relative bg-muted overflow-hidden">
                  {post.featuredImage && (post.featuredImage.startsWith("/") || post.featuredImage.startsWith("http://") || post.featuredImage.startsWith("https://")) ? (
                    <Image
                      src={post.featuredImage}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-5xl font-bold text-muted-foreground/30">
                      {post.title.charAt(0)}
                    </div>
                  )}
                </div>
                <div className="p-5 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    {post.tags[0] && <span>{post.tags[0]}</span>}
                    <span>·</span>
                    <span>{post.readTime || 1} min read</span>
                  </div>
                  <h3 className="font-semibold text-lg group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <div className="flex items-center gap-2 pt-2">
                    <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-xs font-medium text-primary">
                      {post.authorName?.charAt(0) || "?"}
                    </div>
                    <span className="text-sm text-muted-foreground">{post.authorName}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Explore Topics + Popular Reads - two columns */}
      <section className="container py-16 border-t">
        <div className="grid lg:grid-cols-3 gap-12">
          {categories.length > 0 && (
            <div className="lg:col-span-1">
              <h2 className="text-xl font-bold mb-6">Explore Topics</h2>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/category/${cat.slug}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-colors text-sm font-medium"
                  >
                    {cat.name} <span className="text-muted-foreground text-xs">{cat.count}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
          {popular.length > 0 && (
            <div className={categories.length > 0 ? "lg:col-span-2" : "lg:col-span-3"}>
              <h2 className="text-xl font-bold mb-6">Popular Reads</h2>
              <div className="space-y-4">
                {popular.slice(0, 3).map((post) => (
                  <Link key={post.slug} href={`/blog/${post.slug}`} className="flex gap-4 group">
                    <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0 bg-muted">
                      {post.featuredImage && (post.featuredImage.startsWith("/") || post.featuredImage.startsWith("http://") || post.featuredImage.startsWith("https://")) ? (
                        <Image
                          src={post.featuredImage}
                          alt={post.title}
                          width={80}
                          height={80}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-2xl font-bold text-muted-foreground/50">
                          {post.title.charAt(0)}
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold group-hover:text-primary transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-0.5">{post.readTime || 1} min read</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter - Stay in the loop */}
      <section id="newsletter" className="bg-muted/50 py-20">
        <NewsletterSignup />
      </section>
    </div>
  );
}
