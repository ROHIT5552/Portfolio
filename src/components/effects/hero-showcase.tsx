"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  FileDown,
  Layers,
  MapPin,
  TrendingUp,
} from "lucide-react";
import { newraShowcase, siteConfig, swabhimanData } from "@/lib/data";
import { SpotlightCard } from "@/components/effects/spotlight-card";
import { cn } from "@/lib/utils";

type TabId = "profile" | "ventures" | "impact";

const TABS: { id: TabId; label: string; icon: typeof Code2 }[] = [
  { id: "profile", label: "profile.ts", icon: Code2 },
  { id: "ventures", label: "Ventures", icon: Layers },
  { id: "impact", label: "Impact", icon: TrendingUp },
];

const IMPACT_ITEMS = [
  {
    value: "~30%",
    label: "Faster Page Load Times",
    detail: "Lazy loading, code splitting & bundle tuning across 6+ apps",
    targetWidth: "78%",
    accent: "from-sky-400 to-blue-500",
  },
  {
    value: "500+",
    label: "Dynamic Workflows Powered",
    detail: "Multi-tenant JSON Schema form builder with +30% admin speed",
    targetWidth: "92%",
    accent: "from-indigo-400 to-blue-500",
  },
  {
    value: "36",
    label: "States & UTs Mapped",
    detail: "Regulatory coverage & 157 extracts in NewRa Atlas 2.1",
    targetWidth: "84%",
    accent: "from-amber-400 to-orange-400",
  },
] as const;

const COPY_PAYLOAD = JSON.stringify(
  {
    name: siteConfig.name,
    role: siteConfig.title,
    experience: "3.8+ years",
    founderOf: "SWABHIMAN (Web + Android)",
    recentCompany: "NewRa Grids (6 Platforms)",
    stack: ["React.js", "Next.js", "TypeScript", "Node.js", "NestJS", "PostgreSQL", "Redis"],
    availability: siteConfig.availability,
    website: siteConfig.url,
    email: siteConfig.email,
  },
  null,
  2
);

/** Interactive Developer Command Deck replacing the spinning AI globe in Hero */
export function HeroShowcase() {
  const [activeTab, setActiveTab] = useState<TabId>("profile");
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(COPY_PAYLOAD);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="relative mx-auto w-full max-w-lg">
      {/* Subtle ambient glow behind card */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-4 -z-10 rounded-[2rem] opacity-35 blur-3xl dark:opacity-45"
        style={{
          background:
            "radial-gradient(circle at 30% 20%, rgba(59,130,246,0.35), transparent 60%), radial-gradient(circle at 80% 80%, rgba(99,102,241,0.28), transparent 55%)",
        }}
      />

      {/* Floating Brand Micro-Chips (xl+ only to keep smaller screens spotless) */}
      <motion.a
        href="#swabhiman"
        className="glass glow-amber absolute -top-4 -right-3 z-20 hidden items-center gap-2 rounded-2xl border border-amber-500/35 px-3 py-2 text-xs font-semibold text-foreground shadow-lg transition-transform hover:scale-105 xl:flex"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <Image
          src={swabhimanData.icon}
          alt=""
          width={20}
          height={20}
          className="size-5 rounded-md object-cover"
        />
        <span className="text-amber-600 dark:text-amber-300">SWABHIMAN</span>
      </motion.a>

      <motion.a
        href="#newra"
        className="glass glow-ai absolute -bottom-4 -left-4 z-20 hidden items-center gap-2 rounded-2xl border border-accent/35 px-3 py-2 text-xs font-semibold text-foreground shadow-lg transition-transform hover:scale-105 xl:flex"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 5.4, delay: 0.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="relative flex size-5 items-center justify-center overflow-hidden rounded-md bg-white p-0.5">
          <Image
            src={newraShowcase.mark}
            alt=""
            width={18}
            height={18}
            className="size-4 object-contain"
          />
        </span>
        <span className="text-accent">NewRa Grids</span>
      </motion.a>

      {/* Main Command Deck Card */}
      <SpotlightCard
        tilt
        spotlightColor="rgba(96, 165, 250, 0.16)"
        className="glass glow-ai rounded-3xl border border-border/80 bg-card/90 shadow-2xl dark:bg-[#0f172a]/90"
      >
        {/* Window Chrome + Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 px-4 py-3 sm:px-5">
          <div className="flex items-center gap-1.5" aria-hidden>
            <span className="size-2.5 rounded-full bg-rose-400/80" />
            <span className="size-2.5 rounded-full bg-amber-400/80" />
            <span className="size-2.5 rounded-full bg-emerald-400/80" />
          </div>

          <div
            className="flex items-center gap-1 rounded-full border border-border/60 bg-muted/60 p-0.5"
            role="tablist"
            aria-label="Developer snapshot tabs"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "relative inline-flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors sm:px-3 sm:text-xs",
                    active
                      ? "text-accent-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="hero-deck-tab"
                      className="absolute inset-0 -z-0 rounded-full bg-accent"
                      transition={{ type: "spring", stiffness: 380, damping: 28 }}
                    />
                  )}
                  <Icon className="relative z-10 size-3 shrink-0" />
                  <span className="relative z-10 whitespace-nowrap">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex size-7 cursor-pointer items-center justify-center rounded-full border border-border/70 text-muted-foreground transition-colors hover:border-accent/40 hover:text-accent"
            aria-label="Copy profile JSON"
            title={copied ? "Copied!" : "Copy profile JSON"}
          >
            {copied ? (
              <Check className="size-3.5 text-emerald-500" />
            ) : (
              <Copy className="size-3.5" />
            )}
          </button>
        </div>

        {/* Dynamic Tab Body */}
        <div className="min-h-[275px] p-5 sm:min-h-[295px] sm:p-6">
          <AnimatePresence mode="wait">
            {activeTab === "profile" && (
              <motion.div
                key="profile"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="font-mono text-[12px] leading-[1.85] sm:text-[13px]"
              >
                <p className="text-muted-foreground/70">
                  {"// rohithiwrale.in — quick snapshot"}
                </p>
                <p>
                  <span className="text-indigo-500 dark:text-indigo-400">const</span>{" "}
                  <span className="text-sky-600 dark:text-sky-300">rohit</span>{" "}
                  <span className="text-muted-foreground">=</span>{" "}
                  <span className="text-foreground">{"{"}</span>
                </p>
                <div className="pl-4 sm:pl-5">
                  <p>
                    <span className="text-muted-foreground">role:</span>{" "}
                    <span className="text-emerald-600 dark:text-emerald-300">
                      &quot;Full Stack Developer&quot;
                    </span>
                    ,
                  </p>
                  <p>
                    <span className="text-muted-foreground">exp:</span>{" "}
                    <span className="text-amber-600 dark:text-amber-300">
                      &quot;3.8+ years&quot;
                    </span>
                    ,
                  </p>
                  <p>
                    <span className="text-muted-foreground">founder:</span>{" "}
                    <a
                      href="#swabhiman"
                      className="text-amber-600 underline decoration-amber-500/40 underline-offset-4 hover:decoration-amber-400 dark:text-amber-300"
                    >
                      &quot;SWABHIMAN App&quot;
                    </a>
                    ,
                  </p>
                  <p>
                    <span className="text-muted-foreground">recent:</span>{" "}
                    <a
                      href="#newra"
                      className="text-sky-600 underline decoration-sky-500/40 underline-offset-4 hover:decoration-sky-400 dark:text-sky-300"
                    >
                      &quot;NewRa Grids (6 apps)&quot;
                    </a>
                    ,
                  </p>
                  <p>
                    <span className="text-muted-foreground">stack:</span>{" "}
                    <span className="text-foreground">[</span>
                    <span className="text-blue-600 dark:text-blue-300">
                      &quot;Next.js&quot;
                    </span>
                    ,{" "}
                    <span className="text-blue-600 dark:text-blue-300">
                      &quot;NestJS&quot;
                    </span>
                    ,{" "}
                    <span className="text-blue-600 dark:text-blue-300">
                      &quot;PostgreSQL&quot;
                    </span>
                    <span className="text-foreground">]</span>,
                  </p>
                  <p>
                    <span className="text-muted-foreground">openToWork:</span>{" "}
                    <span className="text-indigo-500 dark:text-indigo-400">true</span>
                    <span className="ml-1 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-accent" />
                  </p>
                </div>
                <p className="text-foreground">{"};"}</p>
              </motion.div>
            )}

            {activeTab === "ventures" && (
              <motion.div
                key="ventures"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="space-y-3"
              >
                <a
                  href="#swabhiman"
                  className="group flex items-start gap-3.5 rounded-2xl border border-amber-500/30 bg-amber-500/5 p-4 transition-all hover:border-amber-400/60 hover:bg-amber-500/10"
                >
                  <div className="relative size-12 shrink-0 overflow-hidden rounded-xl border border-amber-400/40 bg-amber-400">
                    <Image
                      src={swabhimanData.icon}
                      alt="SWABHIMAN logo"
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-display text-base font-semibold text-foreground">
                        SWABHIMAN
                      </p>
                      <ArrowUpRight className="size-4 text-amber-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-amber-600 dark:text-amber-300">
                      Founder &amp; Lead Developer
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                      0% commission local services marketplace · Web, PWA &amp;
                      Android (Marathi, Hindi, English).
                    </p>
                  </div>
                </a>

                <a
                  href="#newra"
                  className="group flex items-start gap-3.5 rounded-2xl border border-accent/30 bg-accent/5 p-4 transition-all hover:border-accent/60 hover:bg-accent/10"
                >
                  <div className="relative size-12 shrink-0 overflow-hidden rounded-xl border border-border bg-white p-1.5">
                    <Image
                      src={newraShowcase.mark}
                      alt="NewRa Grids emblem"
                      fill
                      className="object-contain p-1"
                      sizes="48px"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-display text-base font-semibold text-foreground">
                        NewRa Grids
                      </p>
                      <ArrowUpRight className="size-4 text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-accent">
                      Full Stack Developer · Sep–Dec 2026
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                      Shipped across Lens, Atlas 2.1, IPP Comparator,
                      ResourceLab, GEP CRM &amp; web/docs.
                    </p>
                  </div>
                </a>
              </motion.div>
            )}

            {activeTab === "impact" && (
              <motion.div
                key="impact"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="space-y-4"
              >
                {IMPACT_ITEMS.map((item, idx) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-border/60 bg-background/50 p-3.5"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-sm font-semibold text-foreground">
                        {item.label}
                      </p>
                      <span className="font-display text-lg font-bold text-accent">
                        {item.value}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {item.detail}
                    </p>
                    <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                      <motion.div
                        className={cn(
                          "h-full rounded-full bg-gradient-to-r",
                          item.accent
                        )}
                        initial={{ width: 0 }}
                        animate={{ width: item.targetWidth }}
                        transition={{
                          duration: 0.65,
                          delay: idx * 0.08,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer Status Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 bg-muted/30 px-4 py-3 text-xs text-muted-foreground sm:px-5">
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.7)]" />
            <span className="inline-flex items-center gap-1">
              <MapPin className="size-3 text-accent" />
              Chhatrapati Sambhajinagar, IN
            </span>
          </div>
          <a
            href={siteConfig.resumeUrl}
            download
            className="inline-flex items-center gap-1 font-medium text-accent transition-colors hover:underline"
          >
            <FileDown className="size-3.5" />
            Resume PDF
          </a>
        </div>
      </SpotlightCard>
    </div>
  );
}
