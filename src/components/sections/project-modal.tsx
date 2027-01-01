"use client";

import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";
import type { ProjectItem } from "@/lib/data";
import { GitHubIcon, GooglePlayIcon } from "@/components/icons/social";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <Dialog.Root
      open={Boolean(project)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm" />
        <Dialog.Content className="fixed top-1/2 left-1/2 z-[90] max-h-[88dvh] w-[calc(100vw-1.5rem)] max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-3xl border border-border bg-card p-5 shadow-2xl outline-none sm:p-8">
          {project && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-5 sm:space-y-6"
            >
              <div className="flex items-start justify-between gap-3 sm:gap-4">
                <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                  {project.logo && (
                    <div className="relative size-12 shrink-0 overflow-hidden rounded-2xl border border-border bg-white/95 p-1.5 shadow-sm sm:size-14">
                      <Image
                        src={project.logo}
                        alt={`${project.title} logo`}
                        fill
                        className="object-contain p-1"
                        sizes="56px"
                      />
                    </div>
                  )}
                  <div>
                    <div className="mb-1 flex flex-wrap items-center gap-2">
                      <Badge variant="accent">{project.year}</Badge>
                      {project.status && (
                        <Badge variant="outline">{project.status}</Badge>
                      )}
                    </div>
                    <Dialog.Title className="font-display text-2xl tracking-tight text-foreground sm:text-3xl">
                      {project.title}
                    </Dialog.Title>
                    {project.role && (
                      <p className="mt-0.5 text-sm font-medium text-accent">
                        {project.role}
                      </p>
                    )}
                  </div>
                </div>

                <Dialog.Close asChild>
                  <button
                    type="button"
                    aria-label="Close project details"
                    className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border transition-colors hover:bg-muted"
                  >
                    <X className="size-4" />
                  </button>
                </Dialog.Close>
              </div>

              {project.image && (
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border bg-white/95">
                  <Image
                    src={project.image}
                    alt={`${project.title} preview`}
                    fill
                    className={
                      project.id === "newra-lens"
                        ? "object-contain p-2"
                        : "object-cover"
                    }
                    sizes="(max-width: 768px) 92vw, 640px"
                  />
                </div>
              )}

              <Dialog.Description className="text-base leading-relaxed text-muted-foreground">
                {project.description}
              </Dialog.Description>

              {project.highlights.length > 0 && (
                <div>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-foreground/75">
                    Key Highlights
                  </p>
                  <ul className="space-y-2">
                    {project.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2.5 text-sm text-muted-foreground"
                      >
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>

              {(project.playStore ||
                project.link ||
                project.github ||
                project.secondaryGithub) && (
                <div className="flex flex-wrap gap-3 border-t border-border pt-5">
                  {project.playStore && (
                    <Button
                      size="sm"
                      className="bg-amber-400 font-semibold text-slate-950 hover:bg-amber-300"
                      asChild
                    >
                      <a
                        href={project.playStore}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <GooglePlayIcon className="size-3.5" />
                        Google Play
                        <ArrowUpRight className="size-3.5" />
                      </a>
                    </Button>
                  )}
                  {project.link && (
                    <Button variant="accent" size="sm" asChild>
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live Website
                        <ArrowUpRight className="size-3.5" />
                      </a>
                    </Button>
                  )}
                  {project.github && (
                    <Button variant="outline" size="sm" asChild>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <GitHubIcon className="size-3.5" />
                        GitHub Repo
                      </a>
                    </Button>
                  )}
                  {project.secondaryGithub && (
                    <Button variant="ghost" size="sm" asChild>
                      <a
                        href={project.secondaryGithub}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <GitHubIcon className="size-3.5" />
                        v1 Repo
                      </a>
                    </Button>
                  )}
                </div>
              )}
            </motion.div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
