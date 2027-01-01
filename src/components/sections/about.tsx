"use client";

import {
  Award,
  Cloud,
  Download,
  Gauge,
  Layers,
  MapPin,
  Rocket,
} from "lucide-react";
import { awards, siteConfig } from "@/lib/data";
import { SectionHeader } from "@/components/effects/section-header";
import { ScrollReveal } from "@/components/effects/scroll-reveal";
import { SpotlightCard } from "@/components/effects/spotlight-card";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/effects/magnetic-button";

const pillars = [
  {
    icon: Layers,
    metric: "6+ Apps",
    title: "Enterprise Full Stack",
    description:
      "End-to-end delivery across React, Next.js, TypeScript, Node.js, NestJS, Prisma & PostgreSQL.",
  },
  {
    icon: Gauge,
    metric: "~30% Faster",
    title: "Performance & SEO",
    description:
      "Lazy loading, code splitting, bundle optimization, SSG, structured data & Core Web Vitals.",
  },
  {
    icon: Rocket,
    metric: "Founder",
    title: "0-to-1 Product Builder",
    description:
      "Founded and shipped SWABHIMAN across web, PWA & Capacitor Android with zero commission.",
  },
  {
    icon: Cloud,
    metric: "3+ Clouds",
    title: "Docker, Redis & CI/CD",
    description:
      "Production deployments on Vercel, Render, Neon PostgreSQL, AWS (EC2/S3/IAM) & Cloudflare Workers.",
  },
] as const;

export function About() {
  return (
    <section id="about" className="section-padding">
      <div className="container-wide">
        <ScrollReveal>
          <SectionHeader
            label="About"
            title="Engineering with intent"
            description="I turn complex product ideas into fast, resilient web & mobile experiences — from enterprise energy platforms to my own startup."
          />
        </ScrollReveal>

        <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <ScrollReveal direction="left">
            <div className="grid gap-4 sm:grid-cols-2">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <SpotlightCard
                    key={pillar.title}
                    tilt
                    className="glass group h-full rounded-3xl border border-border/80 p-5 transition-all duration-300 hover:border-accent/40 hover:glow-sm sm:p-6"
                  >
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <span className="flex size-10 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent/20">
                        <Icon className="size-5" />
                      </span>
                      <span className="font-mono text-xs font-semibold text-accent">
                        {pillar.metric}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {pillar.description}
                    </p>
                  </SpotlightCard>
                );
              })}
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.12}>
            <div className="min-w-0 space-y-5 sm:space-y-6">
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                I&apos;m a Full Stack Developer with{" "}
                <span className="font-medium text-foreground">
                  3.8+ years of experience
                </span>{" "}
                building production-ready applications using React.js, Next.js,
                TypeScript, Node.js, NestJS, PostgreSQL, MongoDB, and Redis —
                delivering{" "}
                <span className="font-medium text-foreground">
                  6+ enterprise applications
                </span>
                , cutting load times by ~30%, and shipping a dynamic form builder
                powering 500+ workflows.
              </p>
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                Most recently, I contributed across 4 core areas of the
                renewable-energy platform suite at{" "}
                <span className="font-medium text-foreground">NewRa Grids</span>{" "}
                (NewRa Lens, Atlas 2.1, IPP Comparator, ResourceLab &amp; GEP CRM).
                I am also the{" "}
                <span className="font-medium text-amber-600 dark:text-amber-300">
                  Founder &amp; Lead Developer of SWABHIMAN
                </span>
                , a zero-commission hyper-local services marketplace built for
                Chhatrapati Sambhajinagar across web and Android.
              </p>

              <div className="flex items-start gap-2 text-sm text-muted-foreground sm:items-center sm:text-base">
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent sm:mt-0" />
                <span>{siteConfig.location}</span>
              </div>

              <div className="space-y-3 pt-1">
                {awards.slice(0, 2).map((award) => (
                  <div key={award.title} className="flex items-start gap-3">
                    <Award className="mt-0.5 size-4 shrink-0 text-accent" />
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {award.title}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {award.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-3 pt-3 sm:flex-row sm:flex-wrap sm:gap-4">
                <MagneticButton strength={0.25} className="w-full sm:w-auto" as="div">
                  <Button variant="accent" size="lg" className="w-full sm:w-auto" asChild>
                    <a href={siteConfig.resumeUrl} download>
                      <Download className="size-4" />
                      Download Resume
                    </a>
                  </Button>
                </MagneticButton>
                <MagneticButton strength={0.25} className="w-full sm:w-auto" as="div">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto" asChild>
                    <a href="#newra">See NewRa Grids Work</a>
                  </Button>
                </MagneticButton>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
