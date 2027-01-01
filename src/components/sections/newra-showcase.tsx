"use client";

import { useState } from "react";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Maximize2,
  X,
  Zap,
} from "lucide-react";
import { newraShowcase } from "@/lib/data";
import { GitHubIcon } from "@/components/icons/social";
import { SectionHeader } from "@/components/effects/section-header";
import { ScrollReveal } from "@/components/effects/scroll-reveal";
import { SpotlightCard } from "@/components/effects/spotlight-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function NewraShowcase() {
  const [selectedId, setSelectedId] = useState<string>(newraShowcase.works[0].id);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activeWork =
    newraShowcase.works.find((w) => w.id === selectedId) ?? newraShowcase.works[0];

  return (
    <section id="newra" className="section-padding cv-auto relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/3 right-0 -z-10 h-[320px] w-[320px] rounded-full opacity-18 blur-[90px] sm:h-[500px] sm:w-[500px] sm:blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, oklch(0.66 0.18 258) 0%, transparent 70%)",
        }}
      />

      <div className="container-wide">
        <ScrollReveal>
          <SectionHeader
            label="Recent Company Experience"
            title="NewRa Grids Ecosystem"
            description="All platforms, backends, regulatory tools, and web experiences I contributed to at NewRa Grids (Sep 2026 — Dec 2026)."
          />
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <SpotlightCard
            spotlightColor="rgba(59, 130, 246, 0.15)"
            className="glass glow-ai rounded-[1.5rem] border border-accent/25 p-5 sm:rounded-[2rem] sm:p-8 lg:p-12"
          >
            {/* Company Header with Official Logo */}
            <div className="flex flex-wrap items-center justify-between gap-5 border-b border-border/60 pb-6 sm:gap-6 sm:pb-8">
              <div className="min-w-0 space-y-2.5 sm:space-y-3">
                <div className="flex items-center gap-4">
                  <Image
                    src={newraShowcase.logoDark}
                    alt="NewRa Grids logo"
                    width={220}
                    height={40}
                    style={{ width: "auto" }}
                    className="hidden h-7 object-contain sm:h-9 dark:block"
                  />
                  <Image
                    src={newraShowcase.logoLight}
                    alt="NewRa Grids logo"
                    width={220}
                    height={40}
                    style={{ width: "auto" }}
                    className="block h-7 object-contain sm:h-9 dark:hidden"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground sm:text-sm">
                  <span className="font-medium text-foreground">
                    {newraShowcase.role}
                  </span>
                  <span>·</span>
                  <span>{newraShowcase.period}</span>
                  <span className="hidden sm:inline">·</span>
                  <span className="w-full sm:w-auto">{newraShowcase.location}</span>
                </div>
              </div>

              <div className="flex w-full flex-wrap gap-2.5 sm:w-auto">
                <Button variant="accent" size="sm" className="flex-1 sm:flex-none" asChild>
                  <a
                    href={newraShowcase.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    newragrids.com
                    <ArrowUpRight className="size-3.5" />
                  </a>
                </Button>
                <Button variant="outline" size="sm" className="flex-1 sm:flex-none" asChild>
                  <a
                    href={newraShowcase.energyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    newragrids.energy
                    <ArrowUpRight className="size-3.5" />
                  </a>
                </Button>
              </div>
            </div>

            <p className="mt-5 max-w-4xl text-sm leading-relaxed text-muted-foreground sm:mt-6 sm:text-base">
              {newraShowcase.summary}
            </p>

            {/* Interactive Platform Preview + 6-Project Tabs */}
            <div className="mt-8 grid items-start gap-6 sm:mt-10 sm:gap-8 lg:grid-cols-[0.95fr_1.05fr]">
              {/* Left: Real Dashboard Mockup + Selector List */}
              <div className="min-w-0 space-y-5 sm:space-y-6">
                <div
                  className="group relative cursor-pointer overflow-hidden rounded-2xl border border-border bg-white/95 p-2.5 shadow-lg transition-all hover:border-accent/40 sm:p-3"
                  onClick={() => setLightboxOpen(true)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") setLightboxOpen(true);
                  }}
                  aria-label="Enlarge NewRa Grids platform dashboard preview"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl">
                    <Image
                      src={newraShowcase.dashboardImage}
                      alt="NewRa Grids platform analytics dashboard"
                      fill
                      className="object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 88vw, 44vw"
                    />
                  </div>
                  <span className="glass absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-slate-900 opacity-90 shadow-sm transition-opacity group-hover:opacity-100 sm:right-4 sm:bottom-4">
                    <Maximize2 className="size-3" />
                    Preview
                  </span>
                </div>

                {/* Clickable Project Selector Grid */}
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {newraShowcase.works.map((work, idx) => {
                    const active = work.id === selectedId;
                    return (
                      <button
                        key={work.id}
                        type="button"
                        onClick={() => setSelectedId(work.id)}
                        className={cn(
                          "relative cursor-pointer rounded-2xl border p-3.5 text-left transition-all duration-300 sm:p-4",
                          active
                            ? "border-accent/50 bg-accent/10 shadow-sm"
                            : "border-border/70 bg-background/40 hover:border-accent/30 hover:bg-accent/5"
                        )}
                      >
                        {active && (
                          <motion.span
                            layoutId="newra-work-indicator"
                            className="absolute top-3 right-3 size-2 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]"
                            transition={{ type: "spring", stiffness: 380, damping: 28 }}
                          />
                        )}
                        <p className="font-mono text-[10px] tracking-wider text-accent uppercase sm:text-[11px]">
                          0{idx + 1} · {work.category}
                        </p>
                        <p className="mt-1 font-display text-sm font-semibold text-foreground sm:text-base">
                          {work.name}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right: Animated Active Project Detail Card */}
              <div className="min-w-0 rounded-3xl border border-border/70 bg-background/55 p-5 sm:p-7 lg:p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeWork.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-6"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-4">
                      <div className="relative size-12 shrink-0 overflow-hidden rounded-xl border border-border bg-white/95 p-1.5 shadow-sm">
                        <Image
                          src={newraShowcase.mark}
                          alt="NewRa Grids emblem"
                          fill
                          className="object-contain p-1"
                          sizes="48px"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <Badge variant="accent" className="mb-2 gap-1 whitespace-nowrap text-[11px]">
                          <Zap className="size-3 shrink-0" />
                          {activeWork.category}
                        </Badge>
                        <h3 className="font-display text-2xl tracking-tight text-foreground sm:text-3xl">
                          {activeWork.name}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-accent">
                          {activeWork.tagline}
                        </p>
                      </div>
                    </div>

                    <p className="leading-relaxed text-muted-foreground">
                      {activeWork.description}
                    </p>

                    <div>
                      <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-foreground/70">
                        What I Delivered
                      </p>
                      <ul className="space-y-2.5">
                        {activeWork.deliverables.map((d) => (
                          <li
                            key={d}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                          >
                            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {activeWork.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-3 border-t border-border/60 pt-5">
                      {activeWork.liveUrl && (
                        <Button variant="accent" size="sm" asChild>
                          <a
                            href={activeWork.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Visit Platform
                            <ArrowUpRight className="size-3.5" />
                          </a>
                        </Button>
                      )}
                      {activeWork.githubUrl && (
                        <Button variant="outline" size="sm" asChild>
                          <a
                            href={activeWork.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <GitHubIcon className="size-3.5" />
                            View GitHub
                          </a>
                        </Button>
                      )}
                      {activeWork.secondaryGithubUrl && (
                        <Button variant="ghost" size="sm" asChild>
                          <a
                            href={activeWork.secondaryGithubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <GitHubIcon className="size-3.5" />
                            v1 Repository
                          </a>
                        </Button>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </SpotlightCard>
        </ScrollReveal>
      </div>

      {/* Lightbox Dialog for NewRa Dashboard */}
      <Dialog.Root open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-sm" />
          <Dialog.Content className="fixed top-1/2 left-1/2 z-[90] w-[94vw] max-w-5xl -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-border bg-white p-3 shadow-2xl outline-none sm:p-5">
            <Dialog.Title className="sr-only">
              NewRa Grids Platform Dashboard Preview
            </Dialog.Title>
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
              <Image
                src={newraShowcase.dashboardImage}
                alt="NewRa Grids platform analytics dashboard full view"
                fill
                className="object-contain"
                sizes="95vw"
              />
            </div>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close preview"
                className="absolute top-4 right-4 flex size-10 cursor-pointer items-center justify-center rounded-full bg-slate-900/85 text-white transition-colors hover:bg-slate-900"
              >
                <X className="size-5" />
              </button>
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
