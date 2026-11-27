"use client";

import { motion } from "framer-motion";
import type { ElementType, ReactNode } from "react";

type Part = string | { text: string; className?: string };

/**
 * Word-by-word masked reveal. Each word rises out of its own clipping
 * box when the heading scrolls into view.
 */
export default function RevealText({
  parts,
  as = "h2",
  className = "",
  delay = 0,
  stagger = 0.045,
  children,
}: {
  parts: Part[];
  as?: ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
  children?: ReactNode;
}) {
  const Tag = as;
  const words: { word: string; className?: string }[] = [];
  parts.forEach((part) => {
    const text = typeof part === "string" ? part : part.text;
    const cls = typeof part === "string" ? undefined : part.className;
    text
      .split(" ")
      .filter(Boolean)
      .forEach((word) => words.push({ word, className: cls }));
  });

  return (
    <Tag className={className}>
      <span className="sr-only">{words.map((w) => w.word).join(" ")}</span>
      <motion.span
        aria-hidden="true"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-12% 0px -12% 0px" }}
        transition={{ staggerChildren: stagger, delayChildren: delay }}
        className="inline"
      >
        {words.map((w, i) => (
          <span key={i} className="reveal-mask mr-[0.24em] last:mr-0">
            <motion.span
              variants={{
                hidden: { y: "108%", rotate: 4 },
                show: {
                  y: "0%",
                  rotate: 0,
                  transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
                },
              }}
              className={`inline-block origin-bottom-left ${w.className ?? ""}`}
            >
              {w.word}
            </motion.span>
          </span>
        ))}
      </motion.span>
      {children}
    </Tag>
  );
}
