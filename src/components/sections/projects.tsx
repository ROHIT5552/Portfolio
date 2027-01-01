"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import {
  projectCategories,
  projects,
  type ProjectCategory,
  type ProjectItem,
} from "@/lib/data";
import { GitHubIcon, GooglePlayIcon } from "@/components/icons/social";
import { SectionHeader } from "@/components/effects/section-header";
import { ScrollReveal } from "@/components/effects/scroll-reveal";
import { SpotlightCard } from "@/components/effects/spotlight-card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const ProjectModal = dynamic(
  () => import("@/components/sections/project-modal").then((m) => m.ProjectModal),
  { ssr: false }
);

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filtered =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="section-padding cv-auto">
      <div className="container-wide">
        <ScrollReveal>
          <SectionHeader
            label="Work"
            title="All Projects & Products"
            description="Filter by category and click any card for highlights, architecture details, and live/store/GitHub links."
          />
        </ScrollReveal>

        {/* Interactive Category Filter Bar */}
        <ScrollReveal delay={0.05} className="mb-8 sm:mb-10">
          <div className="flex flex-wrap gap-2">
            {projectCategories.map((cat) => {
              const active = activeCategory === cat.id;
              const count =
                cat.id === "all"
                  ? projects.length
                  : projects.filter((p) => p.category === cat.id).length;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={cn(
                    "relative cursor-pointer rounded-full border px-3 py-1.5 text-xs font-medium transition-colors sm:px-4 sm:py-2 sm:text-sm",
                    active
                      ? "border-accent/50 text-accent-foreground"
                      : "border-border bg-card/50 text-muted-foreground hover:border-accent/30 hover:text-foreground"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      className="absolute inset-0 -z-0 rounded-full bg-accent"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {cat.label}
                    <span
                      className={cn(
                        "rounded-full px-1.5 py-0.5 text-[10px]",
                        active
                          ? "bg-black/15 text-accent-foreground"
                          : "bg-muted text-muted-foreground"
                      )}
                    >
                      {count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Animated Project Grid */}
        <motion.div layout className="grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                className="min-w-0"
                initial={{ opacity: 0, scale: 0.96, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -6 }}
                transition={{
                  duration: 0.3,
                  delay: Math.min(i * 0.025, 0.15),
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <ProjectCard
                  project={project}
                  onOpen={() => setSelectedProject(project)}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}

function ProjectCard({
  project,
  onOpen,
}: {
  project: ProjectItem;
  onOpen: () => void;
}) {
  const isSwabhiman = project.id === "swabhiman";

  return (
    <SpotlightCard
      tilt
      spotlightColor={
        isSwabhiman
          ? "rgba(255, 194, 26, 0.18)"
          : "rgba(59, 130, 246, 0.15)"
      }
      className={cn(
        "group flex h-full cursor-pointer flex-col rounded-3xl border bg-card transition-all duration-500 hover:glow-sm",
        isSwabhiman
          ? "border-amber-500/35 hover:border-amber-400/60"
          : "border-border hover:border-accent/40"
      )}
      onClick={onOpen}
    >
      <div
        className={cn(
          "pointer-events-none absolute inset-0 bg-gradient-to-br opacity-55 transition-opacity duration-500 group-hover:opacity-100",
          project.gradient
        )}
      />
      <div className="pointer-events-none absolute inset-0 noise" />

      <div className="relative flex h-full flex-col p-6 sm:p-7">
        {/* Top Meta + Action Links */}
        <div className="mb-5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-muted-foreground">
              {project.year}
            </span>
            {project.featured && (
              <Badge
                variant={isSwabhiman ? "default" : "accent"}
                className={cn(
                  "gap-1 px-2.5 py-0.5 text-[10px]",
                  isSwabhiman &&
                    "border-amber-500/40 bg-amber-500/15 text-amber-600 dark:text-amber-300"
                )}
              >
                <Sparkles className="size-2.5" />
                {isSwabhiman ? "Founder" : "Featured"}
              </Badge>
            )}
          </div>

          <div
            className="flex items-center gap-1.5"
            onClick={(e) => e.stopPropagation()}
          >
            {project.playStore && (
              <a
                href={project.playStore}
                target="_blank"
                rel="noopener noreferrer"
                className="flex size-8 items-center justify-center rounded-full border border-amber-500/40 bg-amber-400 text-slate-950 transition-transform hover:scale-110"
                aria-label={`${project.title} on Google Play`}
                title="Google Play Store"
              >
                <GooglePlayIcon className="size-3.5" />
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass flex size-8 items-center justify-center rounded-full transition-colors hover:text-accent"
                aria-label={`${project.title} GitHub repository`}
                title="GitHub Repository"
              >
                <GitHubIcon className="size-3.5" />
              </a>
            )}
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="glass flex size-8 items-center justify-center rounded-full transition-colors hover:text-accent"
                aria-label={`${project.title} live website`}
                title="Live Website"
              >
                <ArrowUpRight className="size-3.5" />
              </a>
            )}
          </div>
        </div>

        {/* Optional Preview Image */}
        {project.image && (
          <div className="relative mb-5 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border/60 bg-white/95">
            <Image
              src={project.image}
              alt={`${project.title} preview`}
              fill
              className={cn(
                "transition-transform duration-700 group-hover:scale-105",
                project.id === "newra-lens"
                  ? "object-contain p-2"
                  : "object-cover"
              )}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        )}

        {/* Logo + Title */}
        <div className="flex items-start gap-3">
          {project.logo && (
            <div className="relative mt-0.5 size-10 shrink-0 overflow-hidden rounded-xl border border-border bg-white/95 p-1 shadow-sm">
              <Image
                src={project.logo}
                alt={`${project.title} logo`}
                fill
                className={cn(
                  project.id === "swabhiman" ? "object-cover" : "object-contain p-1"
                )}
                sizes="40px"
              />
            </div>
          )}
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-xl tracking-tight text-foreground sm:text-2xl">
              {project.title}
            </h3>
            {project.subtitle && (
              <p className="mt-0.5 text-xs font-medium text-accent">
                {project.subtitle}
              </p>
            )}
          </div>
        </div>

        <p className="mt-3.5 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tags.slice(0, 4).map((tag) => (
            <Badge key={tag} variant="default" className="glass text-[11px]">
              {tag}
            </Badge>
          ))}
          {project.tags.length > 4 && (
            <Badge variant="outline" className="text-[11px]">
              +{project.tags.length - 4}
            </Badge>
          )}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-border/50 pt-3.5 text-xs font-medium text-muted-foreground transition-colors group-hover:text-foreground">
          <span>{project.role ?? "View case study"}</span>
          <span className="inline-flex items-center gap-1 text-accent">
            Details
            <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </SpotlightCard>
  );
}
