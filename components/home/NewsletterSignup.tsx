"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail } from "lucide-react";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="container max-w-2xl mx-auto text-center p-12 rounded-xl bg-card border shadow-sm">
        <Mail className="h-12 w-12 mx-auto text-primary mb-4" />
        <h3 className="text-2xl font-bold mb-2">Thanks for subscribing!</h3>
        <p className="text-muted-foreground">
          Get thoughtful essays on software, AI and growth—delivered to your inbox.
        </p>
      </div>
    );
  }

  return (
    <div className="container max-w-2xl mx-auto text-center">
      <Mail className="h-10 w-10 mx-auto text-primary mb-6" />
      <h3 className="text-2xl md:text-3xl font-bold mb-2">Stay in the loop</h3>
      <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
        Get thoughtful essays on software, AI and growth—delivered weekly. No spam, unsubscribe anytime.
      </p>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
        <Input
          type="email"
          placeholder="your@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="flex-1 h-12 rounded-lg"
        />
        <Button type="submit" disabled={status === "loading"} className="h-12 px-8 shrink-0">
          {status === "loading" ? "..." : "Subscribe"}
        </Button>
      </form>
      {status === "error" && (
        <p className="text-sm text-destructive mt-2">Something went wrong. Try again.</p>
      )}
    </div>
  );
}
