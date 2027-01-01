"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle, Check, Copy, Mail, Phone, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/data";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/social";
import { SectionHeader } from "@/components/effects/section-header";
import { ScrollReveal } from "@/components/effects/scroll-reveal";
import { SpotlightCard } from "@/components/effects/spotlight-card";
import { MagneticButton } from "@/components/effects/magnetic-button";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const subject = String(data.get("subject") ?? "");
    const message = String(data.get("message") ?? "");

    const body = [`Name: ${name}`, `Email: ${email}`, "", message].join("\n");
    const mailto = `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;

    await new Promise((r) => setTimeout(r, 600));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section-padding cv-auto">
      <div className="container-wide">
        <ScrollReveal>
          <SectionHeader
            label="Contact"
            title="Let's work together"
            description="Open to Full Stack Developer roles (Pune / Remote), freelance builds, and collaborations around SWABHIMAN."
            align="center"
          />
        </ScrollReveal>

        <div className="mx-auto grid max-w-5xl gap-8 sm:gap-10 lg:grid-cols-5">
          <ScrollReveal direction="left" className="min-w-0 lg:col-span-2">
            <div className="space-y-4">
              <SpotlightCard className="glass rounded-3xl p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-accent/10 sm:size-12">
                      <Mail className="size-5 text-accent" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-muted-foreground">Email</p>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="block text-[13px] font-medium break-all transition-colors hover:text-accent sm:text-sm xl:text-[15px] xl:break-normal"
                      >
                        {siteConfig.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border transition-colors hover:border-accent/50 hover:text-accent"
                  >
                    {copiedEmail ? (
                      <Check className="size-4 text-emerald-500" />
                    ) : (
                      <Copy className="size-4" />
                    )}
                  </button>
                </div>
              </SpotlightCard>

              <SpotlightCard className="glass rounded-3xl p-5 sm:p-6">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-accent/10 sm:size-12">
                    <Phone className="size-5 text-accent" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">Phone</p>
                    <a
                      href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                      className="text-sm font-medium transition-colors hover:text-accent sm:text-base"
                    >
                      {siteConfig.phone}
                    </a>
                  </div>
                </div>
              </SpotlightCard>

              <SpotlightCard className="glass rounded-3xl p-5 sm:p-6">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-accent/10 sm:size-12">
                    <MapPin className="size-5 text-accent" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">Location</p>
                    <p className="text-sm font-medium text-foreground">
                      {siteConfig.location}
                    </p>
                  </div>
                </div>
              </SpotlightCard>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button variant="outline" size="sm" className="min-w-[120px] flex-1" asChild>
                  <a
                    href={siteConfig.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <LinkedInIcon className="size-4" />
                    LinkedIn
                  </a>
                </Button>
                <Button variant="outline" size="sm" className="min-w-[120px] flex-1" asChild>
                  <a
                    href={siteConfig.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GitHubIcon className="size-4" />
                    GitHub
                  </a>
                </Button>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.12} className="min-w-0 lg:col-span-3">
            <SpotlightCard className="glass rounded-3xl p-5 sm:p-8">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-16 text-center"
                  >
                    <CheckCircle className="mb-4 size-12 text-accent" />
                    <h3 className="font-display text-2xl">Opening mail app…</h3>
                    <p className="mt-2 text-muted-foreground">
                      Your message draft is ready in your email client.
                    </p>
                    <Button
                      variant="outline"
                      className="mt-6"
                      onClick={() => setSubmitted(false)}
                    >
                      Send another message
                    </Button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="name"
                          className="mb-2 block text-sm font-medium"
                        >
                          Name
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          autoComplete="name"
                          className={inputClass}
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          className="mb-2 block text-sm font-medium"
                        >
                          Email
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          className={inputClass}
                          placeholder="you@example.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="subject"
                        className="mb-2 block text-sm font-medium"
                      >
                        Subject
                      </label>
                      <input
                        id="subject"
                        name="subject"
                        type="text"
                        required
                        className={inputClass}
                        placeholder="Project or role inquiry"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="mb-2 block text-sm font-medium"
                      >
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        className={cn(inputClass, "resize-none")}
                        placeholder="Tell me about the role or project..."
                      />
                    </div>

                    <MagneticButton strength={0.2} className="w-full sm:w-auto" as="div">
                      <Button
                        type="submit"
                        variant="accent"
                        size="lg"
                        disabled={loading}
                        className="w-full sm:w-auto"
                      >
                        {loading ? (
                          <span className="flex items-center gap-2">
                            <span className="size-4 animate-spin rounded-full border-2 border-accent-foreground border-t-transparent" />
                            Sending...
                          </span>
                        ) : (
                          <>
                            Send Message
                            <Send className="size-4" />
                          </>
                        )}
                      </Button>
                    </MagneticButton>
                  </motion.form>
                )}
              </AnimatePresence>
            </SpotlightCard>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

const inputClass =
  "w-full rounded-xl border border-border bg-background/50 px-4 py-3 text-sm transition-all placeholder:text-muted-foreground/60 focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/20";
