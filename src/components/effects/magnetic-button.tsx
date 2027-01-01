"use client";

import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  as?: "button" | "a" | "div";
  href?: string;
  onClick?: () => void;
  "aria-label"?: string;
}

/** Zero-rerender magnetic wrapper using Framer Motion values, auto-disabled on touch devices */
export function MagneticButton({
  children,
  className,
  strength = 0.35,
  as = "button",
  href,
  onClick,
  "aria-label": ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [canHover, setCanHover] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 180, damping: 18, mass: 0.12 });
  const y = useSpring(rawY, { stiffness: 180, damping: 18, mass: 0.12 });

  useEffect(() => {
    const hoverQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setCanHover(hoverQuery.matches && !reduceQuery.matches);
    update();
    hoverQuery.addEventListener("change", update);
    reduceQuery.addEventListener("change", update);
    return () => {
      hoverQuery.removeEventListener("change", update);
      reduceQuery.removeEventListener("change", update);
    };
  }, []);

  const handleMouse = (e: MouseEvent) => {
    if (!canHover) return;
    const el = ref.current;
    if (!el) return;
    const { left, top, width, height } = el.getBoundingClientRect();
    rawX.set((e.clientX - left - width / 2) * strength);
    rawY.set((e.clientY - top - height / 2) * strength);
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const Component = as === "a" ? motion.a : as === "div" ? motion.div : motion.button;

  return (
    <motion.div
      ref={ref}
      onMouseMove={canHover ? handleMouse : undefined}
      onMouseLeave={canHover ? handleLeave : undefined}
      style={canHover ? { x, y } : undefined}
      className={cn("inline-block", className)}
    >
      <Component
        className={cn(className?.includes("w-full") && "w-full")}
        href={href}
        onClick={onClick}
        aria-label={ariaLabel}
        whileTap={{ scale: 0.97 }}
      >
        {children}
      </Component>
    </motion.div>
  );
}
