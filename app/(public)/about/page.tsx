import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "About",
  description: "About ShiftNativeTech",
};

export default function AboutPage() {
  return (
    <div className="container max-w-3xl py-16">
      <h1 className="text-4xl font-bold mb-8">About ShiftNativeTech</h1>
      <div className="prose prose-lg dark:prose-invert max-w-none">
        <p>
          We build and scale your software smarter and faster. ShiftNativeTech helps
          non-technical founders overcome technical hurdles—from performance issues
          to AI integration and mobile app development.
        </p>
        <p>
          Our blog shares practical guides on software, AI, and growth. No jargon,
          just outcomes.
        </p>
      </div>
      <Link href="/contact" className="mt-8 inline-block">
        <Button>Get in touch</Button>
      </Link>
    </div>
  );
}
