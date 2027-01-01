"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";

type Node = { id: number; x: number; y: number };

const NODES: Node[] = [
  { id: 0, x: 18, y: 28 },
  { id: 1, x: 42, y: 18 },
  { id: 2, x: 68, y: 32 },
  { id: 3, x: 82, y: 55 },
  { id: 4, x: 58, y: 72 },
  { id: 5, x: 30, y: 68 },
  { id: 6, x: 48, y: 48 },
  { id: 7, x: 22, y: 50 },
];

const EDGES: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 0],
  [6, 1],
  [6, 2],
  [6, 4],
  [6, 5],
  [7, 0],
  [7, 6],
  [7, 5],
];

/** Lightweight neural-net motif using compositor-friendly opacity/scale animations */
export function NeuralField({ className }: { className?: string }) {
  const pairs = useMemo(
    () =>
      EDGES.map(([a, b]) => ({
        a: NODES[a],
        b: NODES[b],
        key: `${a}-${b}`,
      })),
    []
  );

  return (
    <div className={className} aria-hidden>
      <svg
        viewBox="0 0 100 100"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid meet"
      >
        {pairs.map(({ a, b, key }, i) => (
          <motion.line
            key={key}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke="var(--ai-line)"
            strokeWidth="0.35"
            initial={{ opacity: 0.25 }}
            animate={{ opacity: [0.25, 0.72, 0.3] }}
            transition={{
              duration: 2.8,
              delay: i * 0.1,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
          />
        ))}
        {NODES.map((n, i) => (
          <g key={n.id}>
            <motion.circle
              cx={n.x}
              cy={n.y}
              r="1.5"
              fill="var(--accent)"
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
              animate={{ opacity: [0.45, 1, 0.45], scale: [0.85, 1.25, 0.85] }}
              transition={{
                duration: 2.4 + (i % 3) * 0.3,
                delay: i * 0.12,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            {i === 6 && (
              <motion.circle
                cx={n.x}
                cy={n.y}
                r="4"
                fill="none"
                stroke="var(--secondary)"
                strokeWidth="0.3"
                style={{ transformBox: "fill-box", transformOrigin: "center" }}
                animate={{ opacity: [0.6, 0, 0.6], scale: [0.8, 1.5, 0.8] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}
