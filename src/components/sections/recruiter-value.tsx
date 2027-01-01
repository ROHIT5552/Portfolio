"use client";

import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Clock,
  FileDown,
  PhoneCall,
  Rocket,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { siteConfig } from "@/lib/data";
import { SectionHeader } from "@/components/effects/section-header";
import { ScrollReveal } from "@/components/effects/scroll-reveal";
import { SpotlightCard } from "@/components/effects/spotlight-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const valuePillars = [
  {
    icon: Clock,
    tag: "Available Now",
    title: "Immediate Impact",
    description:
      "Immediate joiner open to Pune & remote roles. Ready to contribute day one across React, Next.js, TypeScript, Node.js, NestJS & PostgreSQL.",
  },
  {
    icon: Bot,
    tag: "AI-Driven",
    title: "Faster AI-Native Shipping",
    description:
      "Pairs engineering fundamentals with Copilot, Cursor, Claude, Gemini & ChatGPT to prototype, build, test & refactor production features faster.",
  },
  {
    icon: Rocket,
    tag: "0-to-1 Owner",
    title: "Product & Startup Mindset",
    description:
      "Founded SWABHIMAN across web, PWA & Android and contributed across 4 core renewable-energy areas at NewRa Grids with CI/CD & Docker.",
  },
  {
    icon: TrendingUp,
    tag: "~30% · 500+",
    title: "Measurable Results",
    description:
      "Cut page load time by ~30%, delivered 6+ enterprise apps, and built a multi-tenant JSON Schema form builder enabling 500+ custom workflows.",
  },
] as const;

const agentCallbackPoints = [
  "Responsive Next.js & React frontend connected to Node.js/Express REST APIs",
  "Twilio voice & automated customer callback workflows with Supabase auth & database",
  "Containerized with Docker and built using reusable, accessible UI components",
] as const;

const agentCallbackTags = [
  "Next.js",
  "React.js",
  "Node.js",
  "Express.js",
  "Supabase",
  "Twilio Voice",
  "Docker",
] as const;

export function RecruiterValue() {
  return (
    <section id="value" className="section-padding cv-auto">
      <div className="container-wide">
        <ScrollReveal>
          <SectionHeader
            label="For Recruiters"
            title="Why hire me?"
            description="A production-focused Full Stack Developer who combines core engineering discipline with AI-driven velocity to ship real business outcomes."
          />
        </ScrollReveal>

        {/* 4 Recruiter Value Pillars */}
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {valuePillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <ScrollReveal key={pillar.title} delay={i * 0.06} className="min-w-0">
                <SpotlightCard
                  tilt
                  className="glass group h-full rounded-3xl border border-border/80 p-5 transition-all duration-300 hover:border-accent/40 hover:glow-sm sm:p-6"
                >
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent/20">
                      <Icon className="size-5" />
                    </span>
                    <Badge variant="outline" className="whitespace-nowrap text-[10px]">
                      {pillar.tag}
                    </Badge>
                  </div>
                  <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {pillar.description}
                  </p>
                </SpotlightCard>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Highlighted AI-Driven Project: AgentCallback */}
        <ScrollReveal delay={0.14} className="mt-6 sm:mt-8">
          <SpotlightCard
            spotlightColor="rgba(139, 92, 246, 0.16)"
            className="glass rounded-[1.5rem] border border-violet-500/30 p-5 sm:rounded-[2rem] sm:p-8 lg:p-10"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-violet-500/12 via-transparent to-accent/10"
            />
            <div className="relative grid items-center gap-6 lg:grid-cols-[1.25fr_0.75fr] lg:gap-10">
              <div className="min-w-0 space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-violet-500/40 bg-violet-500/15 text-violet-600 dark:text-violet-300">
                    <PhoneCall className="size-5" />
                  </span>
                  <Badge className="gap-1 border-violet-500/40 bg-violet-500/15 text-violet-700 dark:text-violet-300">
                    <Sparkles className="size-3" />
                    AI-Driven Project Spotlight
                  </Badge>
                  <Badge variant="outline" className="text-[11px]">
                    2025
                  </Badge>
                </div>

                <div>
                  <h3 className="font-display text-2xl tracking-tight text-foreground sm:text-3xl">
                    AgentCallback
                  </h3>
                  <p className="mt-1 text-sm font-medium text-violet-600 dark:text-violet-300">
                    AI-Powered Voice Automation &amp; Callback Platform
                  </p>
                </div>

                <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Built to automate customer voice outreach and callback
                  management end-to-end — integrating real-time Twilio telephony,
                  authentication, Supabase database workflows, and a Dockerized
                  full-stack architecture designed for reliable team delivery.
                </p>

                <ul className="space-y-2">
                  {agentCallbackPoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-snug text-muted-foreground"
                    >
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-violet-500 dark:text-violet-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {agentCallbackTags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Right Quick Hiring Card */}
              <div className="min-w-0 rounded-2xl border border-border/70 bg-background/60 p-5 sm:p-6">
                <p className="font-mono text-[11px] font-semibold tracking-widest text-accent uppercase">
                  Ready for your team
                </p>
                <p className="mt-2 font-display text-xl font-semibold tracking-tight text-foreground">
                  Looking for a Full Stack Developer who ships?
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Full-time, remote, or Pune-based roles. Happy to walk through
                  AgentCallback, SWABHIMAN, or NewRa Grids live in a quick call.
                </p>
                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row lg:flex-col">
                  <Button variant="accent" size="default" className="w-full" asChild>
                    <a href="#contact">
                      Schedule / Get in Touch
                      <ArrowUpRight className="size-4" />
                    </a>
                  </Button>
                  <Button variant="outline" size="default" className="w-full" asChild>
                    <a href={siteConfig.resumeUrl} download>
                      <FileDown className="size-4" />
                      Download Resume PDF
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </ScrollReveal>
      </div>
    </section>
  );
}
