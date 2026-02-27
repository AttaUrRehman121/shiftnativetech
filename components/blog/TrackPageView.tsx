"use client";

import { useEffect } from "react";

interface TrackPageViewProps {
  path: string;
  postId?: string;
}

export default function TrackPageView({ path, postId }: TrackPageViewProps) {
  useEffect(() => {
    fetch("/api/analytics/view", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        path,
        postId: postId ?? null,
        referrer: typeof document !== "undefined" ? document.referrer : null,
      }),
    }).catch(() => {});
  }, [path, postId]);

  return null;
}
