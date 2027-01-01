"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks, siteConfig } from "@/lib/data";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { MagneticButton } from "@/components/effects/magnetic-button";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks.map((l) => l.href.replace("#", ""));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed top-0 right-0 left-0 z-50 transition-all duration-500",
          scrolled ? "py-3" : "py-5"
        )}
      >
        <nav
          className={cn(
            "container-wide mx-auto flex items-center justify-between px-4 transition-all duration-300 sm:px-6 lg:px-10",
            scrolled &&
              "max-w-[calc(100%-1.5rem)] rounded-2xl border border-border/80 bg-background/92 py-2.5 shadow-lg shadow-black/15 backdrop-blur-xl sm:max-w-[calc(100%-2.5rem)] xl:max-w-7xl dark:bg-[#0d1528]/92"
          )}
          aria-label="Main navigation"
        >
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-2 text-base font-semibold tracking-tight sm:text-lg"
            aria-label={`${siteConfig.name} home`}
          >
            <span className="flex size-8 items-center justify-center rounded-lg bg-foreground text-sm text-background transition-transform group-hover:scale-105">
              {siteConfig.name.charAt(0)}
            </span>
            <span className="hidden sm:inline">{siteConfig.name}</span>
          </Link>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={cn(
                    "relative whitespace-nowrap rounded-full px-2.5 py-2 text-sm font-medium transition-colors xl:px-3.5",
                    activeSection === link.href
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {link.label}
                  {activeSection === link.href && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute inset-0 -z-10 rounded-full bg-muted"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <ThemeToggle />
            <MagneticButton className="hidden sm:block" strength={0.25} as="div">
              <Button variant="default" size="sm" asChild>
                <a href="#contact">Let&apos;s Talk</a>
              </Button>
            </MagneticButton>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="size-5" />
            </Button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] overflow-y-auto bg-background/98 backdrop-blur-2xl lg:hidden dark:bg-[#0b1120]/98"
          >
            <div className="flex min-h-full flex-col p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-base font-semibold tracking-tight sm:text-lg">
                  <span className="flex size-8 items-center justify-center rounded-lg bg-foreground text-sm text-background">
                    {siteConfig.name.charAt(0)}
                  </span>
                  <span>{siteConfig.name}</span>
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                >
                  <X className="size-5" />
                </Button>
              </div>
              <ul className="my-8 flex flex-col gap-1.5">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-xl px-4 py-3.5 text-xl font-medium transition-colors hover:bg-muted sm:text-2xl"
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto pt-4">
                <Button variant="default" size="lg" className="w-full" asChild>
                  <a href="#contact" onClick={() => setMobileOpen(false)}>
                    Let&apos;s Talk
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
