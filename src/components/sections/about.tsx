"use client";

import Image from "next/image";
import { MapPin, Download, Award } from "lucide-react";
import { awards, siteConfig } from "@/lib/data";
import { SectionHeader } from "@/components/effects/section-header";
import { ScrollReveal } from "@/components/effects/scroll-reveal";
import { SpotlightCard } from "@/components/effects/spotlight-card";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/effects/magnetic-button";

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

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <ScrollReveal direction="left">
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              <SpotlightCard
                tilt
                className="glass glow-sm relative aspect-[4/5] overflow-hidden rounded-3xl"
              >
                <Image
                  src={siteConfig.profileImage}
                  alt={`${siteConfig.name} — professional headshot`}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 384px, 42vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/45 via-transparent to-transparent" />
              </SpotlightCard>
              <div className="absolute -right-3 -bottom-3 -z-10 h-full w-full rounded-3xl bg-gradient-to-br from-accent/20 to-secondary/10 sm:-right-4 sm:-bottom-4" />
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
                Most recently, I contributed across the renewable-energy platform
                suite at{" "}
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
