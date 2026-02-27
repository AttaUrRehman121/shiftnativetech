"use client";

import { useState } from "react";

interface SEOFormProps {
  defaultTitle: string;
  defaultDesc: string;
  defaultOgImage: string;
}

export default function SEOForm({
  defaultTitle,
  defaultDesc,
  defaultOgImage,
}: SEOFormProps) {
  const [title, setTitle] = useState(defaultTitle);
  const [desc, setDesc] = useState(defaultDesc);
  const [ogImage, setOgImage] = useState(defaultOgImage);
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      await fetch("/api/admin/seo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          seo_title: title,
          seo_desc: desc,
          seo_og_image: ogImage,
        }),
      });
      setStatus("success");
    } catch {
      setStatus("idle");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
      <div className="admin-card p-6 space-y-6">
        <div className="form-control">
          <label className="label" htmlFor="title">
            <span className="label-text font-semibold">Default Meta Title</span>
            <span className="label-text-alt text-muted-foreground">
              {title.length}/60
            </span>
          </label>
          <input
            id="title"
            type="text"
            className="input input-bordered w-full focus:ring-2 focus:ring-primary/20"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div className="form-control">
          <label className="label" htmlFor="desc">
            <span className="label-text font-semibold">Default Meta Description</span>
            <span className="label-text-alt text-muted-foreground">
              {desc.length}/160
            </span>
          </label>
          <textarea
            id="desc"
            className="textarea textarea-bordered w-full focus:ring-2 focus:ring-primary/20 min-h-[100px]"
            rows={3}
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
          />
        </div>
        <div className="form-control">
          <label className="label" htmlFor="ogImage">
            <span className="label-text font-semibold">Default OG Image URL</span>
          </label>
          <input
            id="ogImage"
            type="url"
            className="input input-bordered w-full focus:ring-2 focus:ring-primary/20"
            placeholder="https://your-site.com/og-image.jpg"
            value={ogImage}
            onChange={(e) => setOgImage(e.target.value)}
          />
        </div>
        {status === "success" && (
          <div className="alert alert-success shadow-sm">
            <span>Settings saved successfully.</span>
          </div>
        )}
        <button
          type="submit"
          className="btn btn-primary shadow-lg shadow-primary/25"
          disabled={status === "loading"}
        >
          {status === "loading" ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </form>
  );
}
