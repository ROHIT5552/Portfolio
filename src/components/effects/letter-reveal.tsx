"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type LetterRevealProps = {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  as?: "span" | "div";
};

/** GPU-composited letter reveal (opacity + transform only, no blur repaints) */
export function LetterReveal({
  text,
  className,
  delay = 0,
  stagger = 0.035,
  as: Tag = "span",
}: LetterRevealProps) {
  const letters = text.split("");

  return (
    <Tag className={cn("inline-flex flex-wrap", className)} aria-label={text}>
      {letters.map((char, i) => (
        <motion.span
          key={`${char}-${i}`}
          className="inline-block will-change-transform"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.42,
            delay: delay + i * stagger,
            ease: [0.22, 1, 0.36, 1],
          }}
          aria-hidden={char === " " ? undefined : true}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </Tag>
  );
}
