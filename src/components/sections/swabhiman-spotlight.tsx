"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  MapPin,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { swabhimanData } from "@/lib/data";
import { GooglePlayIcon } from "@/components/icons/social";
import { SectionHeader } from "@/components/effects/section-header";
import { ScrollReveal } from "@/components/effects/scroll-reveal";
import { SpotlightCard } from "@/components/effects/spotlight-card";
import { MagneticButton } from "@/components/effects/magnetic-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function SwabhimanSpotlight() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.2 });
  const [activeScreen, setActiveScreen] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [activeTab, setActiveTab] = useState<string>(swabhimanData.featureTabs[0].id);
  const [copiedPkg, setCopiedPkg] = useState(false);

  useEffect(() => {
    const onVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (paused || !inView || !tabVisible) return;
    const timer = setInterval(() => {
      setActiveScreen((prev) => (prev + 1) % swabhimanData.screens.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused, inView, tabVisible]);

  const currentScreen = swabhimanData.screens[activeScreen];
  const currentTab =
    swabhimanData.featureTabs.find((t) => t.id === activeTab) ??
    swabhimanData.featureTabs[0];

  const handleCopyPackage = async () => {
    try {
      await navigator.clipboard.writeText(swabhimanData.packageId);
      setCopiedPkg(true);
      setTimeout(() => setCopiedPkg(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const prevScreen = () =>
    setActiveScreen(
      (prev) => (prev - 1 + swabhimanData.screens.length) % swabhimanData.screens.length
    );
  const nextScreen = () =>
    setActiveScreen((prev) => (prev + 1) % swabhimanData.screens.length);

  return (
    <section
      ref={sectionRef}
      id="swabhiman"
      className="section-padding cv-auto relative overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/4 -z-10 h-[360px] w-[360px] -translate-y-1/2 rounded-full opacity-18 blur-[90px] sm:h-[480px] sm:w-[480px] sm:blur-[120px]"
        style={{
          background: "radial-gradient(circle, #ffc21a 0%, transparent 70%)",
        }}
      />

      <div className="container-wide">
        <ScrollReveal>
          <SectionHeader
            label="Founder Spotlight"
            title="SWABHIMAN App"
            description="My own startup product — founded, designed, built, and shipped for local skilled workers across Chhatrapati Sambhajinagar."
          />
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <SpotlightCard
            spotlightColor="rgba(255, 194, 26, 0.14)"
            className="glass glow-amber rounded-[1.5rem] border border-amber-500/25 p-5 sm:rounded-[2rem] sm:p-8 lg:p-12"
          >
            <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
              {/* Left Info Column */}
              <div className="min-w-0 space-y-6 sm:space-y-7">
                {/* Brand Lockup + Role Pill */}
                <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="relative size-12 shrink-0 overflow-hidden rounded-2xl border border-amber-400/40 bg-amber-400 shadow-lg shadow-amber-500/20 sm:size-14">
                      <Image
                        src={swabhimanData.icon}
                        alt="SWABHIMAN app icon"
                        fill
                        className="object-cover"
                        sizes="56px"
                      />
                    </div>
                    <div className="min-w-0">
                      <Image
                        src={swabhimanData.logoDark}
                        alt="SWABHIMAN wordmark"
                        width={220}
                        height={44}
                        style={{ width: "auto" }}
                        className="hidden h-7 object-contain object-left sm:h-9 dark:block"
                      />
                      <Image
                        src={swabhimanData.logoLight}
                        alt="SWABHIMAN wordmark"
                        width={220}
                        height={44}
                        style={{ width: "auto" }}
                        className="block h-7 object-contain object-left sm:h-9 dark:hidden"
                      />
                      <p className="mt-1 text-[11px] font-medium tracking-wide text-amber-600 sm:text-xs dark:text-amber-300">
                        {swabhimanData.marathiName} · {swabhimanData.tagline}
                      </p>
                    </div>
                  </div>

                  <Badge className="gap-1.5 border-amber-500/40 bg-amber-500/15 px-3 py-1 text-[11px] text-amber-700 sm:px-3.5 sm:py-1.5 sm:text-xs dark:text-amber-300">
                    <Sparkles className="size-3.5 shrink-0" />
                    {swabhimanData.role}
                  </Badge>
                </div>

                {/* Feature Banner Preview */}
                <div className="group relative aspect-[1024/500] w-full overflow-hidden rounded-2xl border border-amber-500/20 bg-[#0e1726]">
                  <Image
                    src={swabhimanData.banner}
                    alt="SWABHIMAN — Skilled Local Workers. Zero Commission."
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    sizes="(max-width: 640px) 94vw, (max-width: 1024px) 90vw, 52vw"
                  />
                </div>

                <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {swabhimanData.summary}
                </p>

                {/* Metrics Strip */}
                <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
                  {swabhimanData.highlights.map((item) => (
                    <motion.div
                      key={item.label}
                      whileHover={{ y: -3 }}
                      transition={{ type: "spring", stiffness: 320, damping: 22 }}
                      className="min-w-0 rounded-2xl border border-amber-500/20 bg-amber-500/5 px-3.5 py-3 sm:px-4 sm:py-3.5"
                    >
                      <p className="font-display text-lg font-semibold whitespace-nowrap text-gradient-swabhiman sm:text-xl xl:text-[1.35rem]">
                        {item.value}
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {item.label}
                      </p>
                    </motion.div>
                  ))}
                </div>

                {/* Trades Pills */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="mr-1 inline-flex items-center gap-1 text-xs font-medium text-muted-foreground">
                    <MapPin className="size-3.5 text-amber-500" />
                    {swabhimanData.location}:
                  </span>
                  {swabhimanData.trades.map((trade) => (
                    <span
                      key={trade}
                      className="rounded-full border border-border bg-background/50 px-3 py-1 text-xs font-medium text-foreground/90 transition-colors hover:border-amber-500/40"
                    >
                      {trade}
                    </span>
                  ))}
                </div>

                {/* Interactive Tabs: Core Features / Tech Stack / Android & Security */}
                <div className="rounded-2xl border border-border/70 bg-background/40 p-5">
                  <div className="mb-4 flex flex-wrap gap-2">
                    {swabhimanData.featureTabs.map((tab) => {
                      const active = activeTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setActiveTab(tab.id)}
                          className={cn(
                            "relative cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-colors sm:text-sm",
                            active
                              ? "text-slate-950"
                              : "text-muted-foreground hover:text-foreground"
                          )}
                        >
                          {active && (
                            <motion.span
                              layoutId="swabhiman-tab-pill"
                              className="absolute inset-0 -z-0 rounded-full bg-amber-400"
                              transition={{ type: "spring", stiffness: 360, damping: 28 }}
                            />
                          )}
                          <span className="relative z-10">{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.ul
                      key={currentTab.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="grid gap-2.5 sm:grid-cols-2"
                    >
                      {currentTab.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-snug text-muted-foreground"
                        >
                          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-amber-500" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </motion.ul>
                  </AnimatePresence>
                </div>

                {/* CTAs: Play Store + Live Website + Copy Package ID */}
                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
                  <MagneticButton strength={0.25} className="w-full sm:w-auto" as="div">
                    <Button
                      size="lg"
                      className="w-full bg-amber-400 font-semibold text-slate-950 shadow-lg shadow-amber-500/25 hover:bg-amber-300 sm:w-auto"
                      asChild
                    >
                      <a
                        href={swabhimanData.playStoreUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <GooglePlayIcon className="size-4" />
                        Get on Google Play
                        <ArrowUpRight className="size-4" />
                      </a>
                    </Button>
                  </MagneticButton>

                  <MagneticButton strength={0.25} className="w-full sm:w-auto" as="div">
                    <Button variant="outline" size="lg" className="w-full sm:w-auto" asChild>
                      <a
                        href={swabhimanData.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Visit swabhiman.online
                        <ArrowUpRight className="size-4" />
                      </a>
                    </Button>
                  </MagneticButton>

                  <button
                    type="button"
                    onClick={handleCopyPackage}
                    className="inline-flex max-w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-border bg-background/50 px-4 py-2.5 font-mono text-[11px] text-muted-foreground transition-colors hover:border-amber-500/40 hover:text-foreground sm:justify-start sm:text-xs"
                    title="Copy Android package ID"
                  >
                    <Smartphone className="size-3.5 shrink-0 text-amber-500" />
                    <span className="truncate">{swabhimanData.packageId}</span>
                    {copiedPkg ? (
                      <Check className="size-3.5 shrink-0 text-emerald-500" />
                    ) : (
                      <Copy className="size-3.5 shrink-0" />
                    )}
                  </button>
                </div>
              </div>

              {/* Right Column — Interactive Phone Mockup Carousel */}
              <div
                className="flex min-w-0 flex-col items-center"
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
              >
                <SpotlightCard
                  tilt
                  spotlightColor="rgba(255, 194, 26, 0.22)"
                  className="relative max-w-full rounded-[2.4rem] border-[5px] border-slate-900 bg-slate-950 p-1.5 shadow-2xl shadow-amber-500/10 sm:rounded-[2.6rem] sm:border-[6px] sm:p-2 dark:border-slate-700"
                >
                  {/* Phone Notch */}
                  <div
                    aria-hidden
                    className="mx-auto mb-1.5 h-1.5 w-14 rounded-full bg-slate-700 sm:w-16"
                  />

                  <div className="relative aspect-[9/16] w-[min(72vw,240px)] overflow-hidden rounded-[1.85rem] bg-white sm:w-[270px] sm:rounded-[2rem] lg:w-[280px]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentScreen.id}
                        initial={{ opacity: 0, x: 24, scale: 0.98 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: -24, scale: 0.98 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="relative h-full w-full"
                      >
                        <Image
                          src={currentScreen.src}
                          alt={`SWABHIMAN app — ${currentScreen.title}`}
                          fill
                          className="object-cover object-top"
                          sizes="(max-width: 640px) 240px, 280px"
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </SpotlightCard>

                {/* Screen Controls & Dots */}
                <div className="mt-6 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={prevScreen}
                    aria-label="Previous app screenshot"
                    className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-border bg-background/60 transition-colors hover:border-amber-500/50 hover:text-amber-500"
                  >
                    <ChevronLeft className="size-4" />
                  </button>

                  <div className="flex items-center gap-1.5">
                    {swabhimanData.screens.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setActiveScreen(idx)}
                        aria-label={`Show ${s.label} screen`}
                        className={cn(
                          "h-2 cursor-pointer rounded-full transition-all duration-300",
                          idx === activeScreen
                            ? "w-7 bg-amber-400"
                            : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/60"
                        )}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={nextScreen}
                    aria-label="Next app screenshot"
                    className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-border bg-background/60 transition-colors hover:border-amber-500/50 hover:text-amber-500"
                  >
                    <ChevronRight className="size-4" />
                  </button>
                </div>

                {/* Screen Quick Selector + Caption */}
                <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                  {swabhimanData.screens.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setActiveScreen(idx)}
                      className={cn(
                        "cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors",
                        idx === activeScreen
                          ? "bg-amber-400/20 text-amber-600 ring-1 ring-amber-400/50 dark:text-amber-300"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentScreen.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="mt-4 max-w-xs text-center"
                  >
                    <p className="flex items-center justify-center gap-1.5 text-sm font-semibold text-foreground">
                      <ShieldCheck className="size-4 text-amber-500" />
                      {currentScreen.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {currentScreen.caption}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </SpotlightCard>
        </ScrollReveal>
      </div>
    </section>
  );
}
