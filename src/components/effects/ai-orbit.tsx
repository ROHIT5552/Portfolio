"use client";

import { motion } from "framer-motion";

const ORBIT_TOOLS = ["Cursor", "Claude", "Copilot", "Gemini", "ChatGPT"];

/** Floating AI tool orbit — hero / decorative */
export function AiOrbit({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden>
      <div className="relative mx-auto aspect-square w-full max-w-[320px]">
        <motion.div
          className="absolute inset-[10%] rounded-full border border-accent/25"
          animate={{ rotate: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        >
          <span className="absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_12px_var(--accent)]" />
        </motion.div>
        <motion.div
          className="absolute inset-[25%] rounded-full border border-dashed border-secondary/35"
          animate={{ rotate: -360 }}
          transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
        >
          <span className="absolute -bottom-1 left-1/2 size-2.5 -translate-x-1/2 rounded-full bg-secondary shadow-[0_0_10px_var(--secondary)]" />
        </motion.div>
        <motion.div
          className="glass glow-ai absolute inset-[36%] flex items-center justify-center rounded-full"
          whileHover={{ scale: 1.08 }}
          transition={{ type: "spring", stiffness: 300, damping: 18 }}
        >
          <NeuralCore />
        </motion.div>
        {ORBIT_TOOLS.map((label, i) => {
          const angle = (i / ORBIT_TOOLS.length) * Math.PI * 2 - Math.PI / 2;
          const r = 43;
          const x = 50 + Math.cos(angle) * r;
          const y = 50 + Math.sin(angle) * r;
          return (
            <motion.div
              key={label}
              className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${x}%`, top: `${y}%` }}
              animate={{ y: [0, -5, 0] }}
              transition={{
                duration: 2.6,
                delay: i * 0.25,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              whileHover={{ scale: 1.12 }}
            >
              <span className="glass cursor-default whitespace-nowrap rounded-lg px-2.5 py-1 text-[10px] font-medium tracking-wide text-foreground shadow-sm transition-colors hover:border-accent/40 sm:text-xs">
                {label}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function NeuralCore() {
  return (
    <div className="relative flex size-16 items-center justify-center">
      <span
        className="absolute inset-0 rounded-full bg-accent/20"
        style={{ animation: "pulse-ring 2.4s ease-out infinite" }}
      />
      <span
        className="absolute inset-2 rounded-full bg-secondary/15"
        style={{ animation: "pulse-ring 2.4s ease-out 0.6s infinite" }}
      />
      <span className="relative font-display text-sm font-semibold tracking-wider text-gradient">
        RH
      </span>
    </div>
  );
}
