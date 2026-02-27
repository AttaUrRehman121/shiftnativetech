"use client";

import Link from "next/link";
import { motion } from "framer-motion";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  href?: string;
  index?: number;
}

export default function ServiceCard({
  title,
  description,
  icon,
  href = "/work-with-us",
  index = 0,
}: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Link href={href}>
        <div className="card bg-base-100 shadow-lg service-card cursor-pointer h-full border border-base-200/50">
          <div className="card-body">
            <div className="text-4xl text-primary mb-2">{icon}</div>
            <h3 className="card-title">{title}</h3>
            <p className="text-muted-foreground">{description}</p>
            <div className="card-actions justify-end mt-4">
              <span className="link link-primary">Learn more →</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
