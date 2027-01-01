"use client";

import { motion } from "framer-motion";

/** Ambient atmosphere — GPU-composited sapphire, indigo & sky orbs (lighter on mobile) */
export function GradientMesh() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 grain-mesh opacity-55" />
      <div className="absolute inset-0 noise" />
      <motion.div
        className="absolute -left-1/4 top-0 h-[360px] w-[360px] rounded-full opacity-25 blur-[70px] will-change-transform sm:h-[520px] sm:w-[520px] md:h-[640px] md:w-[640px] md:blur-[110px] dark:opacity-30"
        style={{
          background:
            "radial-gradient(circle, oklch(0.62 0.20 262) 0%, transparent 70%)",
        }}
        animate={{ x: [0, 70, 30, 0], y: [0, 30, 70, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute -right-1/4 top-1/4 h-[320px] w-[320px] rounded-full opacity-20 blur-[65px] will-change-transform sm:h-[420px] sm:w-[420px] md:h-[520px] md:w-[520px] md:blur-[105px] dark:opacity-25"
        style={{
          background:
            "radial-gradient(circle, oklch(0.60 0.22 280) 0%, transparent 70%)",
        }}
        animate={{ x: [0, -60, -25, 0], y: [0, 60, 25, 0] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute bottom-0 left-1/3 hidden h-[460px] w-[460px] rounded-full opacity-20 blur-[100px] will-change-transform md:block"
        style={{
          background:
            "radial-gradient(circle, oklch(0.68 0.14 235) 0%, transparent 70%)",
        }}
        animate={{ x: [0, 50, -20, 0], y: [0, -45, 20, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/25 via-background/60 to-background" />
    </div>
  );
}
