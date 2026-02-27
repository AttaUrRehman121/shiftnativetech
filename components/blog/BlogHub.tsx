"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import TagInput from "@/components/blog/TagInput";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { PostMeta } from "@/lib/blog";

interface BlogHubProps {
  posts: PostMeta[];
  allTags: string[];
}

export default function BlogHub({ posts, allTags }: BlogHubProps) {
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const filteredPosts = useMemo(() => {
    if (selectedTags.length === 0) return posts;
    return posts.filter((post) =>
      selectedTags.some((tag) => post.tags.includes(tag))
    );
  }, [posts, selectedTags]);

  return (
    <div>
      <div className="mb-8">
        <label className="block text-sm font-medium mb-2">Filter by topic</label>
        <TagInput
          availableTags={allTags}
          selectedTags={selectedTags}
          onTagsChange={setSelectedTags}
          placeholder="Type topics like AI, Mobile Apps, Scaling..."
        />
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPosts.map((post, i) => (
          <motion.article
            key={post.slug}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 * i }}
          >
            <Link href={`/blog/${post.slug}`} className="group">
              <Card className="h-full overflow-hidden border shadow-sm hover:shadow-md transition-all duration-300">
                <div className="aspect-[4/3] relative bg-muted overflow-hidden">
                  {post.featuredImage && (post.featuredImage.startsWith("/") || post.featuredImage.startsWith("http://") || post.featuredImage.startsWith("https://")) ? (
                    <Image
                      src={post.featuredImage}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-5xl font-bold text-muted-foreground/40">
                      {post.title.charAt(0)}
                    </div>
                  )}
                </div>
                <CardHeader className="space-y-2">
                  <div className="flex flex-wrap gap-2">
                    {post.tags.slice(0, 3).map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs font-normal">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <h2 className="font-semibold text-lg group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                    {post.title}
                  </h2>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {post.excerpt}
                  </p>
                </CardHeader>
                <CardFooter className="text-sm text-muted-foreground">
                  {post.authorName} · {post.readTime || 1} min read ·{" "}
                  {new Date(post.date).toLocaleDateString("en-US")}
                </CardFooter>
              </Card>
            </Link>
          </motion.article>
        ))}
      </div>

      {filteredPosts.length === 0 && (
        <p className="text-center text-muted-foreground py-12">
          No posts match your filters. Try selecting different topics.
        </p>
      )}
    </div>
  );
}
