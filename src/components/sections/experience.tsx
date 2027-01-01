"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, CheckCircle2, GraduationCap, MapPin } from "lucide-react";
import { education, experience } from "@/lib/data";
import { GooglePlayIcon } from "@/components/icons/social";
import { SectionHeader } from "@/components/effects/section-header";
import { ScrollReveal } from "@/components/effects/scroll-reveal";
import { SpotlightCard } from "@/components/effects/spotlight-card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

export function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 60%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="section-padding cv-auto">
      <div className="container-wide">
        <ScrollReveal>
          <SectionHeader
            label="Career"
            title="Professional Journey"
            description="From founding SWABHIMAN and shipping energy-tech platforms at NewRa Grids to engineering 6+ enterprise apps."
          />
        </ScrollReveal>

        <div ref={timelineRef} className="relative">
          {/* Background track (left rail on mobile, center on md+) */}
          <div
            className="absolute top-0 bottom-0 left-3 w-px bg-border md:left-1/2 md:-translate-x-px"
            aria-hidden
          />
          {/* Scroll-linked animated progress track */}
          <motion.div
            style={{ scaleY: lineScale }}
            className="absolute top-0 bottom-0 left-3 w-[2px] origin-top bg-gradient-to-b from-amber-400 via-accent to-secondary md:left-1/2 md:-translate-x-px"
            aria-hidden
          />

          <div className="space-y-8 sm:space-y-12">
            {experience.map((job, i) => {
              const isLeft = i % 2 === 0;
              const isSwabhiman = job.company === "SWABHIMAN";

              return (
                <ScrollReveal key={job.company} delay={i * 0.06}>
                  <div className="relative grid gap-6 pl-9 md:grid-cols-2 md:gap-16 md:pl-0">
                    <div
                      className={cn(
                        "absolute top-7 left-3 z-10 size-3.5 -translate-x-1/2 rounded-full border-2 bg-background md:top-8 md:left-1/2",
                        isSwabhiman
                          ? "border-amber-400 shadow-[0_0_12px_rgba(255,194,26,0.6)]"
                          : "border-accent shadow-[0_0_10px_var(--accent)]"
                      )}
                      aria-hidden
                    />

                    {!isLeft && <div className="hidden md:block" aria-hidden />}

                    <div
                      className={cn("relative min-w-0", !isLeft && "md:col-start-2")}
                    >
                      <SpotlightCard
                        spotlightColor={
                          isSwabhiman
                            ? "rgba(255, 194, 26, 0.14)"
                            : "rgba(59, 130, 246, 0.14)"
                        }
                        className={cn(
                          "glass rounded-3xl p-5 transition-all duration-500 hover:glow-sm sm:p-7 lg:p-8",
                          isSwabhiman && "border-amber-500/30"
                        )}
                      >
                        {/* Top row: Brand Logo + Period */}
                        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            {job.logoDark && job.logoLight ? (
                              <>
                                <Image
                                  src={job.logoDark}
                                  alt={`${job.company} logo`}
                                  width={150}
                                  height={28}
                                  style={{ width: "auto" }}
                                  className="hidden h-7 object-contain dark:block"
                                />
                                <Image
                                  src={job.logoLight}
                                  alt={`${job.company} logo`}
                                  width={150}
                                  height={28}
                                  style={{ width: "auto" }}
                                  className="block h-7 object-contain dark:hidden"
                                />
                              </>
                            ) : job.logo ? (
                              <div className="relative size-10 overflow-hidden rounded-xl border border-amber-400/40 bg-amber-400 shadow-sm">
                                <Image
                                  src={job.logo}
                                  alt={`${job.company} logo`}
                                  fill
                                  className="object-cover"
                                  sizes="40px"
                                />
                              </div>
                            ) : null}

                            {job.badge && (
                              <Badge
                                variant={isSwabhiman ? "default" : "accent"}
                                className={cn(
                                  "text-[11px]",
                                  isSwabhiman &&
                                    "border-amber-500/40 bg-amber-500/15 text-amber-600 dark:text-amber-300"
                                )}
                              >
                                {job.badge}
                              </Badge>
                            )}
                          </div>

                          <span className="rounded-full bg-muted px-3.5 py-1 text-xs font-medium text-muted-foreground">
                            {job.period}
                          </span>
                        </div>

                        <h3 className="font-display text-2xl tracking-tight">
                          {job.role}
                        </h3>
                        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                          <span
                            className={cn(
                              "font-medium",
                              isSwabhiman
                                ? "text-amber-600 dark:text-amber-300"
                                : "text-accent"
                            )}
                          >
                            {job.company}
                          </span>
                          <span className="inline-flex items-center gap-1 text-muted-foreground">
                            <MapPin className="size-3.5" />
                            {job.location}
                          </span>
                        </div>

                        <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                          {job.description}
                        </p>

                        <ul className="mt-4 space-y-2">
                          {job.bullets.map((b) => (
                            <li
                              key={b}
                              className="flex items-start gap-2.5 text-sm leading-snug text-muted-foreground"
                            >
                              <CheckCircle2
                                className={cn(
                                  "mt-0.5 size-4 shrink-0",
                                  isSwabhiman
                                    ? "text-amber-500"
                                    : "text-accent"
                                )}
                              />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>

                        <Separator className="my-6" />

                        <div className="flex flex-wrap items-center justify-between gap-4">
                          <div className="flex flex-wrap gap-1.5">
                            {job.technologies.map((tech) => (
                              <Badge key={tech} variant="outline" className="text-xs">
                                {tech}
                              </Badge>
                            ))}
                          </div>

                          {(job.website || job.playStore) && (
                            <div className="flex flex-wrap gap-2">
                              {job.playStore && (
                                <a
                                  href={job.playStore}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3 py-1 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-300"
                                >
                                  <GooglePlayIcon className="size-3" />
                                  Play Store
                                </a>
                              )}
                              {job.website && (
                                <a
                                  href={job.website}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1 text-xs font-medium transition-colors hover:border-accent/50 hover:text-accent"
                                >
                                  Website
                                  <ArrowUpRight className="size-3" />
                                </a>
                              )}
                            </div>
                          )}
                        </div>
                      </SpotlightCard>
                    </div>

                    {isLeft && <div className="hidden md:block" aria-hidden />}
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>

        <ScrollReveal delay={0.2} className="mt-20">
          <h3 className="mb-8 font-display text-2xl tracking-tight sm:text-3xl">
            Education
          </h3>
          <div className="grid gap-6 md:grid-cols-2">
            {education.map((edu) => (
              <SpotlightCard
                key={edu.school}
                className="glass flex gap-4 rounded-3xl p-6 transition-all duration-500 hover:border-accent/35 hover:glow-sm"
              >
                <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-accent/10">
                  <GraduationCap className="size-5 text-accent" />
                </div>
                <div>
                  <p className="font-medium text-foreground">{edu.degree}</p>
                  <p className="mt-1 text-sm text-accent">{edu.school}</p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {edu.period} · {edu.location}
                  </p>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
