"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="hero min-h-[75vh] hero-gradient relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,oklch(var(--p)/0.15),transparent)]" />
      <div className="hero-content text-center relative z-10">
        <div className="max-w-3xl">
          <motion.h1
            className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            We build and scale your software{" "}
            <span className="text-primary">smarter and faster.</span>
          </motion.h1>
          <motion.p
            className="py-8 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            Hitting a brick wall with your app? Performance issues, need a real
            mobile version, or want to add AI? We help non-technical founders
            get there—without the jargon.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
          >
            <Link
              href="/work-with-us"
              className="btn btn-primary btn-lg shadow-xl shadow-primary/25 hover:shadow-primary/35 hover:-translate-y-0.5 transition-all"
            >
              Work With Us
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
