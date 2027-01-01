"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { aiTools, skills } from "@/lib/data";
import { SectionHeader } from "@/components/effects/section-header";
import { ScrollReveal } from "@/components/effects/scroll-reveal";
import { SpotlightCard } from "@/components/effects/spotlight-card";
import { NeuralField } from "@/components/effects/neural-field";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function Skills() {
  return (
    <section id="skills" className="section-padding cv-auto">
      <div className="container-wide">
        <ScrollReveal>
          <SectionHeader
            label="Expertise"
            title="Skills & Technologies"
            description="A full-stack toolkit spanning modern React/Next.js frontends, NestJS/Node APIs, relational & NoSQL databases, cloud deployments, and AI-accelerated workflows."
          />
        </ScrollReveal>

        <ScrollReveal className="mb-8 sm:mb-10">
          <SpotlightCard className="glass ai-scan glow-ai relative overflow-hidden rounded-3xl p-5 sm:p-8 lg:p-10">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-secondary/10" />
            <div className="absolute inset-0 noise" />
            <NeuralField className="pointer-events-none absolute inset-y-0 right-0 w-1/2 opacity-35 max-md:hidden" />

            <div className="relative">
              <div className="mb-6 flex flex-wrap items-start gap-4 sm:mb-8">
                <div className="relative flex size-11 shrink-0 items-center justify-center rounded-2xl bg-accent/15 text-accent sm:size-12">
                  <span
                    className="absolute inset-0 rounded-2xl bg-accent/20"
                    style={{ animation: "pulse-ring 2.5s ease-out infinite" }}
                  />
                  <Sparkles className="relative size-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-xl tracking-tight sm:text-2xl lg:text-3xl">
                    <span className="text-gradient-ai">AI-Assisted Development</span>
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
                    I work daily with modern AI coding tools to ship faster, write
                    cleaner architecture, and debug complex systems without
                    compromising quality.
                  </p>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-5">
                {aiTools.map((tool, i) => (
                  <motion.div
                    key={tool.name}
                    className="group rounded-2xl border border-border/60 bg-background/45 p-4 backdrop-blur-sm transition-all duration-300 hover:border-accent/40 hover:bg-accent/5 hover:shadow-[0_0_24px_var(--glow)]"
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.04 }}
                    whileHover={{ y: -3 }}
                  >
                    <div className="mb-1.5 flex items-center gap-2">
                      <span className="size-1.5 shrink-0 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]" />
                      <p className="text-sm font-medium text-foreground sm:text-base">
                        {tool.name}
                      </p>
                    </div>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {tool.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </ScrollReveal>

        <div className="grid gap-5 md:grid-cols-2 md:gap-6">
          {skills.map((group, groupIndex) => (
            <ScrollReveal key={group.category} delay={groupIndex * 0.06} className="min-w-0">
              <SpotlightCard
                tilt
                className="glass group h-full rounded-3xl p-5 transition-all duration-500 hover:border-accent/35 hover:glow-sm sm:p-7 lg:p-8"
              >
                <h3 className="mb-4 font-display text-xl tracking-tight sm:mb-6 sm:text-2xl">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <Badge
                      key={skill}
                      variant="outline"
                      className={cn(
                        "px-3 py-1.5 text-xs transition-all duration-200 sm:px-4 sm:py-2 sm:text-sm",
                        "group-hover:border-accent/30 hover:scale-[1.03] hover:border-accent/60 hover:bg-accent/10"
                      )}
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </SpotlightCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
