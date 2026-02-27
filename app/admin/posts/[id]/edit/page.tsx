"use client";

import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { useRouter, useParams } from "next/navigation";
import type { OutputData } from "@editorjs/editorjs";

const EditorJsEditor = dynamic(
  () => import("@/components/admin/EditorJsEditor"),
  { ssr: false, loading: () => <div className="min-h-[320px] rounded-xl border border-input flex items-center justify-center text-muted-foreground">Loading editor...</div> }
);
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Category = { id: string; name: string; slug: string };

export default function EditPostPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [slug, setSlug] = useState("");
  const [categoryId, setCategoryId] = useState<string>("");
  const [featuredImage, setFeaturedImage] = useState("");
  const [featured, setFeatured] = useState(false);
  const [published, setPublished] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([
      fetch("/api/admin/posts/" + id).then((r) => r.json()),
      fetch("/api/admin/categories").then((r) => r.json()),
    ]).then(([postData, catsData]) => {
      if (postData.error) {
        setError(postData.error);
        setLoading(false);
        return;
      }
      setTitle(postData.title);
      setExcerpt(postData.excerpt || "");
      setContent(postData.content || "");
      setTags(postData.postTags?.map((pt: { tag: { name: string } }) => pt.tag.name).join(", ") || "");
      setSlug(postData.slug);
      setCategoryId(postData.categoryId || "");
      setFeaturedImage(postData.featuredImage || "");
      setFeatured(postData.featured || false);
      setPublished(postData.published || false);
      setCategories(Array.isArray(catsData) ? catsData : []);
      setLoading(false);
    });
  }, [id]);

  const generateSlug = () => {
    const s = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    setSlug(s);
  };

  const editorRef = useRef<{ save: () => Promise<OutputData> } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    let contentToSave = content;
    try {
      const latest = await editorRef.current?.save();
      if (latest?.blocks?.length) contentToSave = JSON.stringify(latest);
    } catch {
      /* use content from state */
    }
    if (!title || !slug || !contentToSave) {
      setError("Title, slug, and content are required.");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/admin/posts/" + id, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          excerpt,
          content: contentToSave,
          slug,
          tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
          categoryId: categoryId || null,
          featuredImage: featuredImage || null,
          featured,
          published,
        }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to update post");
      }
      router.push("/admin/posts");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update post");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Delete this post? This cannot be undone.")) return;
    const res = await fetch("/api/admin/posts/" + id, { method: "DELETE" });
    if (res.ok) {
      router.push("/admin/posts");
      router.refresh();
    } else {
      setError("Failed to delete post");
    }
  };

  if (loading) {
    return (
      <div>
        <h1 className="text-3xl font-bold mb-8">Edit Post</h1>
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Edit Post</h1>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => router.back()}>
            Cancel
          </Button>
          <Button variant="destructive" onClick={handleDelete}>
            Delete
          </Button>
        </div>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6 max-w-4xl">
        {error && (
          <div className="rounded-lg border border-destructive/50 bg-destructive/10 px-4 py-3 text-destructive">
            {error}
          </div>
        )}
        <Card>
          <CardHeader>
            <h2 className="text-lg font-semibold">Post details</h2>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                onBlur={generateSlug}
                placeholder="Your post title"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="slug">Slug</Label>
              <Input
                id="slug"
                className="font-mono"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="url-friendly-slug"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="excerpt">Excerpt</Label>
              <textarea
                id="excerpt"
                className="flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                rows={2}
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                placeholder="Short description for cards and SEO"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select value={categoryId || "none"} onValueChange={(v) => setCategoryId(v === "none" ? "" : v)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">No category</SelectItem>
                  {categories.map((c) => (
                    <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="tags">Tags</Label>
              <Input
                id="tags"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="AI, Business, Scaling (comma-separated)"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="featuredImage">Featured image URL</Label>
              <Input
                id="featuredImage"
                value={featuredImage}
                onChange={(e) => setFeaturedImage(e.target.value)}
                placeholder="/uploads/image.jpg"
              />
            </div>
            <div className="flex gap-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <Switch checked={featured} onCheckedChange={setFeatured} />
                <span className="font-medium">Featured post</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <Switch checked={published} onCheckedChange={setPublished} />
                <span className="font-medium">Published</span>
              </label>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h2 className="text-lg font-semibold">Content</h2>
            <p className="text-sm text-muted-foreground">
              Write your post. Use the toolbar to add bold, headings, lists, images, and YouTube videos.
            </p>
          </CardHeader>
          <CardContent>
            <EditorJsEditor
              content={content}
              onChange={setContent}
              placeholder="Start writing..."
              editorRef={editorRef}
            />
          </CardContent>
        </Card>

        <div className="flex gap-3">
          <Button type="submit" disabled={saving}>
            {saving ? "Saving..." : "Save Post"}
          </Button>
          <Button type="button" variant="outline" onClick={() => router.back()}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}
