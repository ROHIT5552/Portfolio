"use client";

import { motion } from "framer-motion";

/** Layered architectural background exclusive to the Hero section */
export function HeroBackdrop() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {/* Perspective-masked dot grid */}
      <div
        className="absolute inset-0 opacity-60 dark:opacity-50"
        style={{
          backgroundImage:
            "radial-gradient(color-mix(in oklch, var(--accent) 28%, transparent) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse 75% 65% at 55% 40%, black 25%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 65% at 55% 40%, black 25%, transparent 80%)",
        }}
      />

      {/* Diagonal soft spotlight beam behind the right-side work showcase */}
      <div
        className="absolute -top-24 right-[-10%] h-[560px] w-[560px] rounded-full opacity-35 blur-[95px] sm:h-[680px] sm:w-[680px] sm:blur-[125px] dark:opacity-40"
        style={{
          background:
            "conic-gradient(from 210deg at 50% 50%, oklch(0.62 0.2 262 / 0.45), oklch(0.62 0.22 280 / 0.35), rgba(251, 191, 36, 0.22), oklch(0.62 0.2 262 / 0.45))",
        }}
      />

      {/* Subtle left horizon glow behind display typography */}
      <div
        className="absolute top-1/4 -left-32 h-[380px] w-[380px] rounded-full opacity-20 blur-[90px] sm:h-[460px] sm:w-[460px] dark:opacity-25"
        style={{
          background:
            "radial-gradient(circle, oklch(0.64 0.18 255) 0%, transparent 70%)",
        }}
      />

      {/* Subtle architectural curved arcs (SVG, static geometry + tiny pulsing nodes) */}
      <svg
        className="absolute top-0 right-0 hidden h-[680px] w-[680px] opacity-35 lg:block dark:opacity-30"
        viewBox="0 0 600 600"
        fill="none"
      >
        <defs>
          <linearGradient id="hero-arc-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.45" />
            <stop offset="50%" stopColor="var(--secondary)" stopOpacity="0.25" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </linearGradient>
        </defs>
        <circle
          cx="390"
          cy="260"
          r="210"
          stroke="url(#hero-arc-grad)"
          strokeWidth="1"
          strokeDasharray="4 8"
        />
        <circle
          cx="390"
          cy="260"
          r="300"
          stroke="url(#hero-arc-grad)"
          strokeWidth="1"
          opacity="0.7"
        />
        <motion.circle
          cx="222"
          cy="135"
          r="3.5"
          fill="var(--accent)"
          animate={{ opacity: [0.35, 1, 0.35] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.circle
          cx="535"
          cy="390"
          r="3"
          fill="#fbbf24"
          animate={{ opacity: [0.35, 0.95, 0.35] }}
          transition={{ duration: 4.1, delay: 0.6, repeat: Infinity, ease: "easeInOut" }}
        />
      </svg>

      {/* Bottom hairline divider fading cleanly into About */}
      <div className="absolute right-0 bottom-0 left-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
    </div>
  );
}
