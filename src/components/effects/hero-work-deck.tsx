"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  FileDown,
  Globe,
  Sparkles,
  Zap,
} from "lucide-react";
import { newraShowcase, siteConfig, swabhimanData } from "@/lib/data";
import { GitHubIcon, GooglePlayIcon } from "@/components/icons/social";
import { SpotlightCard } from "@/components/effects/spotlight-card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type DeckItem = {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  roleBadge: string;
  accent: "amber" | "blue" | "indigo" | "violet";
  tags: string[];
  logo?: string;
  image?: string;
  imageFit?: "cover" | "contain";
  metricStrip?: { value: string; label: string }[];
  primaryLabel: string;
  primaryHref: string;
  externalUrl?: string;
  externalLabel?: string;
  playStoreUrl?: string;
  githubUrl?: string;
};

const DECK_ITEMS: DeckItem[] = [
  {
    id: "swabhiman",
    label: "SWABHIMAN",
    title: "SWABHIMAN App",
    subtitle:
      "Zero-commission local skilled-workers marketplace in Chhatrapati Sambhajinagar — Web, PWA & Android.",
    roleBadge: "Founder & Lead Dev",
    accent: "amber",
    logo: swabhimanData.icon,
    image: swabhimanData.banner,
    imageFit: "cover",
    tags: ["Next.js 16", "PostgreSQL", "Capacitor", "FCM"],
    primaryLabel: "Deep Dive",
    primaryHref: "#swabhiman",
    playStoreUrl: swabhimanData.playStoreUrl,
    externalUrl: swabhimanData.liveUrl,
    externalLabel: "Live Site",
  },
  {
    id: "newra-lens",
    label: "NewRa Lens",
    title: "NewRa Lens / GridFlex",
    subtitle:
      "Enterprise energy intelligence platform — bill optimization, Interval IQ, Load DNA & GES/IPP analytics.",
    roleBadge: "NewRa Grids",
    accent: "blue",
    logo: newraShowcase.mark,
    image: newraShowcase.dashboardImage,
    imageFit: "contain",
    tags: ["React", "NestJS", "Prisma", "PostgreSQL"],
    primaryLabel: "All 6 Works",
    primaryHref: "#newra",
    externalUrl: newraShowcase.websiteUrl,
    externalLabel: "newragrids.com",
  },
  {
    id: "newra-atlas",
    label: "Atlas 2.1",
    title: "NewRa Atlas 2.1",
    subtitle:
      "Regulatory intelligence & state settlement rulebook library spanning India's power sector across 36 states & UTs.",
    roleBadge: "Open Source · GitHub",
    accent: "indigo",
    logo: newraShowcase.mark,
    metricStrip: [
      { value: "36", label: "States & UTs" },
      { value: "157", label: "Rulebook Extracts" },
      { value: "v2.1", label: "MYT & TOD Orders" },
    ],
    tags: ["React 19", "Vite 8", "Recharts", "Node.js"],
    primaryLabel: "View Ecosystem",
    primaryHref: "#newra",
    githubUrl: "https://github.com/ROHIT5552/atlas-2.0",
  },
  {
    id: "ai-buzzer",
    label: "AI Buzzer",
    title: "AI Buzzer",
    subtitle:
      "AI-powered productivity dashboard for generating and managing AI content with modern Next.js UI & REST APIs.",
    roleBadge: "Live on Vercel",
    accent: "violet",
    metricStrip: [
      { value: "Live", label: "Vercel Deploy" },
      { value: "Next 14", label: "App Router" },
      { value: "100%", label: "Responsive UI" },
    ],
    tags: ["Next.js", "TypeScript", "Tailwind", "REST API"],
    primaryLabel: "View Projects",
    primaryHref: "#projects",
    externalUrl: "https://ai-buzzer.vercel.app",
    externalLabel: "Live Demo",
    githubUrl: "https://github.com/ROHIT5552/AI_BUZZER",
  },
];

const ACCENT_MAP = {
  amber: {
    border: "border-amber-500/35",
    badge: "border-amber-500/40 bg-amber-500/15 text-amber-700 dark:text-amber-300",
    pillActive: "bg-amber-400 text-slate-950",
    spotlight: "rgba(255, 194, 26, 0.18)",
    metricText: "text-amber-600 dark:text-amber-300",
    barBg: "from-amber-400/20 via-yellow-500/10 to-orange-500/15",
  },
  blue: {
    border: "border-accent/35",
    badge: "border-accent/40 bg-accent/15 text-accent",
    pillActive: "bg-accent text-accent-foreground",
    spotlight: "rgba(59, 130, 246, 0.18)",
    metricText: "text-accent",
    barBg: "from-blue-500/20 via-sky-500/10 to-indigo-500/15",
  },
  indigo: {
    border: "border-indigo-500/35",
    badge: "border-indigo-500/40 bg-indigo-500/15 text-indigo-700 dark:text-indigo-300",
    pillActive: "bg-indigo-500 text-white",
    spotlight: "rgba(99, 102, 241, 0.2)",
    metricText: "text-indigo-600 dark:text-indigo-300",
    barBg: "from-indigo-500/22 via-blue-500/10 to-sky-500/15",
  },
  violet: {
    border: "border-violet-500/35",
    badge: "border-violet-500/40 bg-violet-500/15 text-violet-700 dark:text-violet-300",
    pillActive: "bg-violet-500 text-white",
    spotlight: "rgba(139, 92, 246, 0.2)",
    metricText: "text-violet-600 dark:text-violet-300",
    barBg: "from-violet-500/22 via-fuchsia-500/10 to-blue-500/15",
  },
} as const;

/** Interactive 3D Fanned Work-Showcase Deck + Recruiter Fast-Track bar for Hero */
export function HeroWorkDeck() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      if (!document.hidden) {
        setActiveIndex((prev) => (prev + 1) % DECK_ITEMS.length);
      }
    }, 5200);
    return () => clearInterval(timer);
  }, [paused]);

  const current = DECK_ITEMS[activeIndex];
  const nextItem = DECK_ITEMS[(activeIndex + 1) % DECK_ITEMS.length];
  const style = ACCENT_MAP[current.accent];

  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + DECK_ITEMS.length) % DECK_ITEMS.length);
  const goNext = () =>
    setActiveIndex((prev) => (prev + 1) % DECK_ITEMS.length);

  return (
    <div
      className="relative mx-auto w-full max-w-[500px] lg:max-w-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Top Pill Selector */}
      <div className="mb-4 flex items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Featured works">
          {DECK_ITEMS.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "relative cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors sm:px-3 sm:text-xs",
                  active
                    ? cn("border-transparent", ACCENT_MAP[item.accent].pillActive)
                    : "border-border/80 bg-card/60 text-muted-foreground hover:border-accent/40 hover:text-foreground"
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="hidden items-center gap-1 sm:flex">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous featured project"
            className="flex size-7 cursor-pointer items-center justify-center rounded-full border border-border/80 bg-card/70 text-muted-foreground transition-colors hover:border-accent/50 hover:text-accent"
          >
            <ChevronLeft className="size-3.5" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next featured project"
            className="flex size-7 cursor-pointer items-center justify-center rounded-full border border-border/80 bg-card/70 text-muted-foreground transition-colors hover:border-accent/50 hover:text-accent"
          >
            <ChevronRight className="size-3.5" />
          </button>
        </div>
      </div>

      {/* Layered 3D Deck Wrapper */}
      <div className="relative sm:pr-4 sm:pb-3">
        {/* Back Fanned Card Preview (decorative depth layer on sm+) */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-3 top-3 bottom-0 hidden rotate-[2.2deg] rounded-[1.75rem] border border-border/60 bg-card/45 shadow-lg backdrop-blur-sm transition-transform duration-500 sm:block dark:bg-[#111c34]/60"
        >
          <div className="flex items-center justify-end p-4 opacity-50">
            <span className="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
              Next → {nextItem.label}
            </span>
          </div>
        </div>

        {/* Active Front Showcase Card */}
        <SpotlightCard
          tilt
          spotlightColor={style.spotlight}
          className={cn(
            "glass relative rounded-[1.75rem] border bg-card/92 p-5 shadow-2xl transition-colors duration-500 sm:p-6 dark:bg-[#0f172a]/92",
            style.border
          )}
        >
          <div
            aria-hidden
            className={cn(
              "pointer-events-none absolute inset-0 bg-gradient-to-br opacity-50 transition-all duration-500",
              style.barBg
            )}
          />

          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.985 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-4"
              >
                {/* Header Row */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    {current.logo ? (
                      <div
                        className={cn(
                          "relative size-11 shrink-0 overflow-hidden rounded-xl border border-border shadow-sm",
                          current.id === "swabhiman"
                            ? "border-amber-400/50 bg-amber-400"
                            : "bg-white p-1"
                        )}
                      >
                        <Image
                          src={current.logo}
                          alt={`${current.title} icon`}
                          fill
                          className={
                            current.id === "swabhiman"
                              ? "object-cover"
                              : "object-contain p-1"
                          }
                          sizes="44px"
                        />
                      </div>
                    ) : (
                      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-violet-500/40 bg-violet-500/15 text-violet-500">
                        <Sparkles className="size-5" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <h3 className="truncate font-display text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                        {current.title}
                      </h3>
                      <Badge className={cn("mt-1 whitespace-nowrap text-[10px]", style.badge)}>
                        <Zap className="mr-1 size-2.5" />
                        {current.roleBadge}
                      </Badge>
                    </div>
                  </div>

                  <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
                    0{activeIndex + 1}/0{DECK_ITEMS.length}
                  </span>
                </div>

                {/* Visual Preview (Image OR Metric Tiles) */}
                {current.image ? (
                  <div
                    className={cn(
                      "relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border/70",
                      current.imageFit === "contain"
                        ? "bg-white/95 p-2"
                        : "bg-[#0e1726]"
                    )}
                  >
                    <Image
                      src={current.image}
                      alt={`${current.title} showcase preview`}
                      fill
                      priority={activeIndex === 0}
                      className={
                        current.imageFit === "contain"
                          ? "object-contain p-1"
                          : "object-cover"
                      }
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 500px, 42vw"
                    />
                  </div>
                ) : current.metricStrip ? (
                  <div className="grid grid-cols-3 gap-2.5 rounded-2xl border border-border/70 bg-background/55 p-4 sm:p-5">
                    {current.metricStrip.map((m) => (
                      <div key={m.label} className="min-w-0 text-center">
                        <p
                          className={cn(
                            "font-display text-xl font-bold sm:text-2xl",
                            style.metricText
                          )}
                        >
                          {m.value}
                        </p>
                        <p className="mt-1 text-[10px] leading-tight text-muted-foreground sm:text-xs">
                          {m.label}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : null}

                <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {current.subtitle}
                </p>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1.5">
                  {current.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border/70 bg-background/60 px-2.5 py-0.5 text-[11px] font-medium text-foreground/85"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Links Row */}
                <div className="flex flex-wrap items-center gap-2 border-t border-border/60 pt-3.5">
                  <a
                    href={current.primaryHref}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-transform hover:scale-[1.03]",
                      style.pillActive
                    )}
                  >
                    {current.primaryLabel}
                    <ArrowUpRight className="size-3.5" />
                  </a>

                  {current.playStoreUrl && (
                    <a
                      href={current.playStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-700 transition-colors hover:bg-amber-400 hover:text-slate-950 dark:text-amber-300"
                    >
                      <GooglePlayIcon className="size-3" />
                      Play Store
                    </a>
                  )}

                  {current.externalUrl && (
                    <a
                      href={current.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-border/80 bg-background/60 px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
                    >
                      <Globe className="size-3" />
                      {current.externalLabel ?? "Visit"}
                    </a>
                  )}

                  {current.githubUrl && (
                    <a
                      href={current.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-border/80 bg-background/60 px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
                    >
                      <GitHubIcon className="size-3" />
                      GitHub
                    </a>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </SpotlightCard>
      </div>

      {/* Recruiter Fast-Track Mini Strip */}
      <div className="glass mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/80 px-3.5 py-2.5 sm:px-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="relative size-9 shrink-0 overflow-hidden rounded-full border border-accent/40">
            <Image
              src={siteConfig.profileImage}
              alt={siteConfig.name}
              fill
              className="object-cover object-top"
              sizes="36px"
            />
          </div>
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-foreground">
              3.8+ Yrs · Immediate Joiner
            </p>
            <p className="truncate text-[11px] text-muted-foreground">
              Pune &amp; Remote · Full Stack
            </p>
          </div>
        </div>

        <a
          href={siteConfig.resumeUrl}
          download
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-foreground px-3.5 py-1.5 text-xs font-semibold text-background transition-transform hover:scale-[1.03]"
        >
          <FileDown className="size-3.5" />
          Resume
        </a>
      </div>
    </div>
  );
}
