"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import { siteConfig, stats, swabhimanData } from "@/lib/data";
import { GooglePlayIcon } from "@/components/icons/social";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/effects/magnetic-button";
import { ScrollReveal } from "@/components/effects/scroll-reveal";
import { LetterReveal } from "@/components/effects/letter-reveal";
import { HeroBackdrop } from "@/components/effects/hero-backdrop";
import { HeroWorkDeck } from "@/components/effects/hero-work-deck";
import { SpotlightCard } from "@/components/effects/spotlight-card";
import { AnimatedCounter } from "@/components/effects/animated-counter";

export function Hero() {
  const nameStaggerEnd = siteConfig.name.length * 0.045 + 0.2;

  return (
    <section className="section-padding relative flex min-h-[100dvh] flex-col justify-center overflow-hidden pt-24 pb-12 sm:pt-28 lg:pt-32">
      <HeroBackdrop />
      <div className="container-wide relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div className="min-w-0">
            <motion.div
              className="mb-6 flex flex-wrap items-center gap-2.5 sm:mb-8 sm:gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Badge variant="accent" className="gap-2">
                <span className="relative flex size-2 shrink-0">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex size-2 rounded-full bg-accent" />
                </span>
                <span className="leading-tight">{siteConfig.availability}</span>
              </Badge>

              <a
                href="#swabhiman"
                className="inline-flex items-center gap-2 rounded-full border border-amber-500/35 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-600 transition-colors hover:bg-amber-500/20 dark:text-amber-300"
              >
                <Image
                  src={swabhimanData.icon}
                  alt=""
                  width={16}
                  height={16}
                  className="size-4 shrink-0 rounded"
                />
                <span>Founder of SWABHIMAN</span>
                <Sparkles className="size-3 shrink-0" />
              </a>
            </motion.div>

            <div className="max-w-3xl">
              <h1 className="font-display text-[clamp(2.35rem,7.5vw,5.5rem)] leading-[0.98] tracking-tight">
                <span className="block text-foreground">
                  <LetterReveal text={siteConfig.name} delay={0.12} />
                </span>
                <motion.span
                  className="mt-2 block text-gradient-ai"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: nameStaggerEnd * 0.8,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {siteConfig.title}
                </motion.span>
              </h1>

              <motion.p
                className="mt-3 font-mono text-[11px] tracking-wider text-accent uppercase sm:text-sm"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: nameStaggerEnd * 0.85 }}
              >
                {siteConfig.subtitle}
              </motion.p>

              <motion.p
                className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg lg:text-xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: nameStaggerEnd * 0.9 }}
              >
                {siteConfig.description} Previously shipping renewable-energy platforms at{" "}
                <a
                  href="#newra"
                  className="font-medium text-foreground underline decoration-accent/50 underline-offset-4 transition-colors hover:text-accent"
                >
                  NewRa Grids
                </a>
                .
              </motion.p>

              <motion.div
                className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: nameStaggerEnd }}
              >
                <MagneticButton strength={0.28} className="w-full sm:w-auto" as="div">
                  <Button variant="accent" size="lg" className="w-full sm:w-auto" asChild>
                    <a href="#projects">
                      Explore Projects
                      <ArrowUpRight className="size-4" />
                    </a>
                  </Button>
                </MagneticButton>
                <MagneticButton strength={0.28} className="w-full sm:w-auto" as="div">
                  <Button
                    size="lg"
                    className="w-full bg-amber-400 font-semibold text-slate-950 shadow-lg shadow-amber-500/20 hover:bg-amber-300 sm:w-auto"
                    asChild
                  >
                    <a
                      href={swabhimanData.playStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <GooglePlayIcon className="size-4" />
                      SWABHIMAN App
                    </a>
                  </Button>
                </MagneticButton>
                <MagneticButton strength={0.25} className="w-full sm:w-auto" as="div">
                  <Button variant="glass" size="lg" className="w-full sm:w-auto" asChild>
                    <a href="#contact">Get in Touch</a>
                  </Button>
                </MagneticButton>
              </motion.div>
            </div>
          </div>

          <motion.div
            className="relative mx-auto w-full lg:max-w-none"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <HeroWorkDeck />
          </motion.div>
        </div>

        <ScrollReveal delay={0.35} className="mt-14 sm:mt-18 lg:mt-22">
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 + i * 0.06 }}
                className="min-w-0"
              >
                <SpotlightCard
                  tilt
                  className="glass glow-ai group h-full rounded-2xl p-4 transition-all duration-500 hover:border-accent/35 hover:glow-sm sm:p-6"
                >
                  <p className="font-display text-2xl tracking-tight text-foreground sm:text-3xl lg:text-4xl">
                    <AnimatedCounter value={stat.value} />
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                    {stat.label}
                  </p>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </ScrollReveal>

        <motion.div
          className="mt-12 flex justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: nameStaggerEnd + 0.75 }}
        >
          <a
            href="#about"
            className="flex flex-col items-center gap-2 text-xs tracking-widest text-muted-foreground uppercase transition-colors hover:text-foreground"
            aria-label="Scroll to about section"
          >
            <span>Scroll</span>
            <motion.span
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ArrowDown className="size-4" />
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
