"use client";

import { Share2 } from "lucide-react";

export default function ShareButton() {
  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <button
      type="button"
      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
      onClick={handleShare}
    >
      <Share2 className="h-4 w-4" /> Share
    </button>
  );
}
