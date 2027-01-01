"use client";

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { cn } from "@/lib/utils";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
  tilt?: boolean;
  onClick?: () => void;
}

/** Zero-rerender spotlight glow & optional 3D tilt (disabled automatically on touch / reduced motion) */
export function SpotlightCard({
  children,
  className,
  spotlightColor = "rgba(59, 130, 246, 0.14)",
  tilt = false,
  onClick,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [canHover, setCanHover] = useState(false);

  const px = useMotionValue(-300);
  const py = useMotionValue(-300);
  const hoverOpacity = useMotionValue(0);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 200, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 200, damping: 24 });

  const rotateX = useTransform(smoothY, [0, 1], [4, -4]);
  const rotateY = useTransform(smoothX, [0, 1], [-4, 4]);

  const background = useMotionTemplate`radial-gradient(400px circle at ${px}px ${py}px, ${spotlightColor}, transparent 65%)`;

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

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!canHover) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    px.set(x);
    py.set(y);
    if (tilt) {
      mouseX.set(x / rect.width);
      mouseY.set(y / rect.height);
    }
  };

  const handleEnter = () => {
    if (canHover) hoverOpacity.set(1);
  };

  const handleLeave = () => {
    hoverOpacity.set(0);
    if (tilt) {
      mouseX.set(0.5);
      mouseY.set(0.5);
    }
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={canHover ? handleMove : undefined}
      onMouseEnter={canHover ? handleEnter : undefined}
      onMouseLeave={canHover ? handleLeave : undefined}
      onClick={onClick}
      style={
        tilt && canHover
          ? {
              rotateX,
              rotateY,
              transformPerspective: 900,
              transformStyle: "preserve-3d",
            }
          : undefined
      }
      className={cn("relative overflow-hidden", className)}
    >
      {canHover && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -inset-px transition-opacity duration-300"
          style={{
            opacity: hoverOpacity,
            background,
          }}
        />
      )}
      {children}
    </motion.div>
  );
}
