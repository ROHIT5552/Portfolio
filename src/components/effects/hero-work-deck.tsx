"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { newraShowcase, siteConfig, swabhimanData } from "@/lib/data";
import { SpotlightCard } from "@/components/effects/spotlight-card";

/** Clean editorial portrait centerpiece with 2 minimal proof chips for instant recruiter trust */
export function HeroWorkDeck() {
  return (
    <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[400px]">
      {/* Soft radial backlight behind portrait */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-8 -z-10 rounded-full opacity-50 blur-3xl dark:opacity-60"
        style={{
          background:
            "radial-gradient(circle at 45% 35%, rgba(59,130,246,0.34), transparent 58%), radial-gradient(circle at 75% 75%, rgba(99,102,241,0.24), transparent 55%)",
        }}
      />

      {/* Crisp subtle offset frame border (aligned, not crooked) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] border border-accent/20 bg-gradient-to-br from-accent/10 via-transparent to-secondary/10"
      />

      {/* Floating Proof Chip 1 — Top Right (sm+) */}
      <motion.a
        href="#swabhiman"
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ y: -3 }}
        className="glass absolute top-6 -right-10 z-20 hidden items-center gap-2.5 rounded-2xl border border-amber-500/35 px-3.5 py-2.5 shadow-xl sm:flex"
      >
        <span className="relative size-8 shrink-0 overflow-hidden rounded-lg border border-amber-400/50 bg-amber-400">
          <Image
            src={swabhimanData.icon}
            alt="SWABHIMAN icon"
            fill
            className="object-cover"
            sizes="32px"
          />
        </span>
        <div className="leading-tight">
          <p className="text-xs font-semibold text-foreground">SWABHIMAN</p>
          <p className="text-[11px] font-medium text-amber-600 dark:text-amber-300">
            Founder · Web &amp; App
          </p>
        </div>
        <ArrowUpRight className="ml-0.5 size-3.5 text-amber-500" />
      </motion.a>

      {/* Floating Proof Chip 2 — Bottom Left (sm+) */}
      <motion.a
        href="#newra"
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ y: -3 }}
        className="glass absolute bottom-20 -left-10 z-20 hidden items-center gap-2.5 rounded-2xl border border-accent/35 px-3.5 py-2.5 shadow-xl sm:flex"
      >
        <span className="relative flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-white p-1">
          <Image
            src={newraShowcase.mark}
            alt="NewRa Grids emblem"
            fill
            className="object-contain p-1"
            sizes="32px"
          />
        </span>
        <div className="leading-tight">
          <p className="text-xs font-semibold text-foreground">NewRa Grids</p>
          <p className="text-[11px] font-medium text-accent">
            6 Energy Platforms
          </p>
        </div>
        <ArrowUpRight className="ml-0.5 size-3.5 text-accent" />
      </motion.a>

      {/* Editorial Portrait Card */}
      <SpotlightCard
        tilt
        spotlightColor="rgba(96, 165, 250, 0.16)"
        className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] border border-white/15 bg-card shadow-2xl"
      >
        <Image
          src={siteConfig.profileImage}
          alt={`${siteConfig.name} — ${siteConfig.title}`}
          fill
          priority
          className="object-cover object-top"
          sizes="(max-width: 640px) 88vw, 400px"
        />

        {/* Smooth bottom dark gradient scrim for crisp readable footer caption */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#080f1f]/95 via-[#080f1f]/45 to-transparent"
        />

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white">
          <div className="min-w-0">
            <p className="truncate font-display text-lg font-semibold tracking-tight">
              {siteConfig.name}
            </p>
            <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-slate-200/90">
              <MapPin className="size-3 shrink-0 text-sky-400" />
              <span>Chhatrapati Sambhajinagar, IN</span>
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/20 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-emerald-200 backdrop-blur-md">
            <span className="size-1.5 animate-pulse rounded-full bg-emerald-400" />
            OPEN
          </span>
        </div>
      </SpotlightCard>

      {/* Mobile-only compact proof row (prevents overlap on < 640px phones) */}
      <div className="mt-5 grid grid-cols-2 gap-2.5 sm:hidden">
        <a
          href="#swabhiman"
          className="glass flex items-center gap-2 rounded-2xl border border-amber-500/35 px-3 py-2.5"
        >
          <Image
            src={swabhimanData.icon}
            alt=""
            width={24}
            height={24}
            className="size-6 shrink-0 rounded-md object-cover"
          />
          <div className="min-w-0 leading-tight">
            <p className="truncate text-[11px] font-semibold text-foreground">
              SWABHIMAN
            </p>
            <p className="truncate text-[10px] text-amber-600 dark:text-amber-300">
              Founder
            </p>
          </div>
        </a>
        <a
          href="#newra"
          className="glass flex items-center gap-2 rounded-2xl border border-accent/35 px-3 py-2.5"
        >
          <span className="relative flex size-6 shrink-0 items-center justify-center overflow-hidden rounded-md bg-white p-0.5">
            <Image
              src={newraShowcase.mark}
              alt=""
              width={20}
              height={20}
              className="size-4 object-contain"
            />
          </span>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-[11px] font-semibold text-foreground">
              NewRa Grids
            </p>
            <p className="truncate text-[10px] text-accent">6 Platforms</p>
          </div>
        </a>
      </div>
    </div>
  );
}
