"use client";

import Link from "next/link";
import {
  ArrowUp,
  ArrowUpRight,
  FileDown,
  Mail,
  MapPin,
} from "lucide-react";
import { GitHubIcon, GooglePlayIcon, LinkedInIcon } from "@/components/icons/social";
import { navLinks, newraShowcase, siteConfig, swabhimanData } from "@/lib/data";
import { Separator } from "@/components/ui/separator";

const featuredWorkLinks = [
  { label: "SWABHIMAN App", href: swabhimanData.liveUrl, external: true },
  { label: "Google Play Store", href: swabhimanData.playStoreUrl, external: true },
  { label: "NewRa Grids", href: newraShowcase.websiteUrl, external: true },
  { label: "NewRa Atlas 2.1", href: "https://github.com/ROHIT5552/atlas-2.0", external: true },
  { label: "AI Buzzer", href: "https://ai-buzzer.vercel.app", external: true },
  { label: "Technic Rubber Roller", href: "https://technicrubberroller.vercel.app", external: true },
] as const;

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="cv-auto relative border-t border-border/80 bg-card/40 backdrop-blur-sm">
      {/* Subtle top gradient hairline */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 right-0 left-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent"
      />

      <div className="container-wide px-4 pt-14 pb-10 sm:px-8 sm:pt-16 md:px-12 lg:px-16 xl:px-24">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1 — Brand & Availability */}
          <div className="min-w-0 sm:col-span-2 lg:col-span-4">
            <Link
              href="/"
              className="group inline-flex items-center gap-2.5 text-lg font-semibold tracking-tight"
            >
              <span className="flex size-9 items-center justify-center rounded-xl bg-foreground text-sm font-bold text-background transition-transform group-hover:scale-105">
                {siteConfig.name.charAt(0)}
              </span>
              <span className="font-display text-xl">{siteConfig.name}</span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Full Stack Developer specializing in React, Next.js, TypeScript,
              Node.js &amp; NestJS — and Founder of{" "}
              <a
                href="#swabhiman"
                className="font-medium text-amber-600 hover:underline dark:text-amber-300"
              >
                SWABHIMAN
              </a>
              .
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" />
              Available immediately · Pune &amp; Remote
            </div>

            <div className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground">
              <MapPin className="size-3.5 shrink-0 text-accent" />
              <span>{siteConfig.location}</span>
            </div>
          </div>

          {/* Column 2 — Explore */}
          <div className="min-w-0 lg:col-span-2">
            <h4 className="mb-4 text-xs font-semibold tracking-widest text-foreground/80 uppercase">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-muted-foreground transition-colors hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#certifications"
                  className="text-muted-foreground transition-colors hover:text-accent"
                >
                  Certifications
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 — Featured Work */}
          <div className="min-w-0 lg:col-span-3">
            <h4 className="mb-4 text-xs font-semibold tracking-widest text-foreground/80 uppercase">
              Featured Work
            </h4>
            <ul className="space-y-2.5 text-sm">
              {featuredWorkLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-accent"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="size-3 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Connect */}
          <div className="min-w-0 lg:col-span-3">
            <h4 className="mb-4 text-xs font-semibold tracking-widest text-foreground/80 uppercase">
              Connect
            </h4>

            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex max-w-full items-center gap-2 text-sm font-medium text-foreground break-all transition-colors hover:text-accent sm:break-normal"
            >
              <Mail className="size-4 shrink-0 text-accent" />
              <span>{siteConfig.email}</span>
            </a>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex size-10 items-center justify-center rounded-full border border-border bg-background/60 transition-all hover:border-accent/50 hover:bg-accent/10 hover:text-accent"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <LinkedInIcon className="size-4" />
              </a>
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex size-10 items-center justify-center rounded-full border border-border bg-background/60 transition-all hover:border-accent/50 hover:bg-accent/10 hover:text-accent"
                aria-label="GitHub"
                title="GitHub"
              >
                <GitHubIcon className="size-4" />
              </a>
              <a
                href={swabhimanData.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex size-10 items-center justify-center rounded-full border border-amber-500/35 bg-amber-500/10 text-amber-600 transition-all hover:bg-amber-400 hover:text-slate-950 dark:text-amber-300"
                aria-label="SWABHIMAN on Google Play"
                title="SWABHIMAN on Google Play"
              >
                <GooglePlayIcon className="size-4" />
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href={siteConfig.resumeUrl}
                download
                className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-4 py-2 text-xs font-semibold text-accent transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                <FileDown className="size-3.5" />
                Resume PDF
              </a>
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-background/60 px-3.5 py-2 text-xs font-medium text-muted-foreground transition-colors hover:border-accent/40 hover:text-foreground"
                aria-label="Back to top"
              >
                <ArrowUp className="size-3.5" />
                Top
              </button>
            </div>
          </div>
        </div>

        <Separator className="my-8 sm:my-10" />

        <div className="flex flex-col gap-3 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:text-sm">
          <p>
            © {year}{" "}
            <a
              href={siteConfig.url}
              className="font-medium text-foreground transition-colors hover:text-accent"
            >
              {siteConfig.name}
            </a>{" "}
            · rohithiwrale.in
          </p>
          <p>
            Built with{" "}
            <a
              href="https://nextjs.org"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground transition-colors hover:text-accent"
            >
              Next.js 16
            </a>
            , TypeScript &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
