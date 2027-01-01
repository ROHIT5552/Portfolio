"use client";

import { motion } from "framer-motion";
import { Award, BookOpen, Trophy } from "lucide-react";
import { awards, certifications } from "@/lib/data";
import { SectionHeader } from "@/components/effects/section-header";
import { ScrollReveal } from "@/components/effects/scroll-reveal";
import { SpotlightCard } from "@/components/effects/spotlight-card";

export function Certifications() {
  return (
    <section id="certifications" className="section-padding cv-auto">
      <div className="container-wide">
        <ScrollReveal>
          <SectionHeader
            label="Credentials"
            title="Certifications & Awards"
            description="Formal credentials and recognition backing the craft I bring to every product."
          />
        </ScrollReveal>

        <div className="grid gap-5 sm:gap-6 md:grid-cols-2">
          {certifications.map((cert, i) => (
            <ScrollReveal key={cert.title} delay={i * 0.08} className="min-w-0">
              <SpotlightCard className="glass group relative h-full rounded-3xl p-5 transition-all duration-500 hover:border-accent/35 hover:glow-sm sm:p-8">
                <div className="relative flex items-start gap-5">
                  <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-accent/10 text-accent transition-colors group-hover:bg-accent/15">
                    {i === 0 ? (
                      <BookOpen className="size-6" />
                    ) : (
                      <Award className="size-6" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-col-reverse items-start justify-between gap-2 sm:flex-row sm:gap-3">
                      <h3 className="font-display text-xl tracking-tight text-foreground sm:text-2xl">
                        {cert.title}
                      </h3>
                      <span className="shrink-0 whitespace-nowrap rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                        {cert.year}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-accent">
                      {cert.issuer}
                    </p>
                    <p className="mt-4 leading-relaxed text-muted-foreground">
                      {cert.description}
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.18} className="mt-12">
          <div className="grid gap-4 md:grid-cols-3">
            {awards.map((award, i) => (
              <motion.div
                key={award.title}
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="glass flex items-start gap-4 rounded-2xl p-5"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500">
                  <Trophy className="size-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {award.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {award.description}
                  </p>
                </div>
                <span className="sr-only">{i + 1}</span>
              </motion.div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
