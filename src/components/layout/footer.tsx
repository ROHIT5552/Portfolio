import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/social";
import { siteConfig } from "@/lib/data";
import { Separator } from "@/components/ui/separator";

const socialIcons = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
} as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="section-padding cv-auto border-t border-border">
      <div className="container-wide">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="min-w-0 max-w-md">
            <h3 className="font-display text-2xl tracking-tight sm:text-3xl lg:text-4xl">
              Let&apos;s build something{" "}
              <span className="text-gradient">exceptional</span>
            </h3>
            <p className="mt-4 text-sm text-muted-foreground sm:text-base">
              Open to full-time roles, contract work, and interesting
              collaborations.
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-6 inline-flex max-w-full items-center gap-2 text-base font-medium break-all transition-colors hover:text-accent sm:text-lg sm:break-normal"
            >
              {siteConfig.email}
              <ArrowUpRight className="size-4 shrink-0" />
            </a>
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex gap-3">
              {(
                Object.entries(siteConfig.social) as [
                  keyof typeof socialIcons,
                  string,
                ][]
              ).map(([key, href]) => {
                const Icon = socialIcons[key];
                return (
                  <a
                    key={key}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex size-11 items-center justify-center rounded-full border border-border transition-all hover:border-accent/50 hover:bg-muted hover:text-accent"
                    aria-label={key}
                  >
                    <Icon className="size-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <Separator className="my-10" />

        <div className="flex flex-col gap-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. Crafted with precision.
          </p>
          <p className="flex items-center gap-1">
            Built with{" "}
            <Link
              href="https://nextjs.org"
              className="font-medium text-foreground transition-colors hover:text-accent"
              target="_blank"
              rel="noopener noreferrer"
            >
              Next.js
            </Link>
            {" & "}
            <Link
              href="https://tailwindcss.com"
              className="font-medium text-foreground transition-colors hover:text-accent"
              target="_blank"
              rel="noopener noreferrer"
            >
              Tailwind
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
