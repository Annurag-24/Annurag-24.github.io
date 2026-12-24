"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/content/profile";
import { whatsappUrl } from "@/lib/contact";

export function Contact({ resume }: { resume: ReactNode }) {
  const [copied, setCopied] = useState<"idle" | "done" | "failed">("idle");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied("done");
    } catch {
      setCopied("failed");
    }
    window.setTimeout(() => setCopied("idle"), 2200);
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line bg-ink-2 py-[clamp(72px,10vw,144px)]">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16">
          <Reveal>
            <h2 id="contact-title" className="font-display text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-balance">
              Hiring for a senior or lead engineering role?
            </h2>
            <p className="mt-6 max-w-[34em] text-[clamp(1.05rem,1.4vw,1.25rem)] text-soft">
              {profile.openTo}. {profile.relocation} {profile.relocationPreference} Email is the fastest way to reach me; my resume and profiles are alongside.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="rounded-[28px] border border-line bg-card p-6 sm:p-8">
            <p className="text-sm font-semibold text-soft">Email</p>
            <p className="font-display mt-1 break-all text-xl font-semibold sm:text-2xl">{profile.email}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <ButtonLink href={`mailto:${profile.email}?subject=Senior%20engineering%20role`} variant="solid">
                Email me
              </ButtonLink>
              {resume}
            </div>
            <div className="mt-3 flex flex-wrap gap-3">
              {profile.links.map((l) => (
                <ButtonLink key={l.href} href={l.href}>
                  {l.label}
                </ButtonLink>
              ))}
              <button
                type="button"
                onClick={copy}
                aria-live="polite"
                className="min-h-12 rounded-full border-[1.5px] border-cream/30 px-6 font-semibold transition-colors hover:border-cream hover:bg-cream/5"
              >
                {copied === "done" ? "Copied" : copied === "failed" ? "Select the address to copy" : "Copy email"}
              </button>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.15} className="mt-12 flex flex-wrap items-baseline gap-x-5 gap-y-2 border-t border-line pt-6 text-[15px] text-soft">
          <span className="font-semibold text-cream">Need an app built instead?</span>
          <span>I also take on a few selected projects alongside my role. {profile.freelance.detail}</span>
          <Link href="/work-with-me/#brief" className="inline-flex min-h-11 items-center font-semibold text-cream underline decoration-coral decoration-2 underline-offset-4 hover:text-coral">
            Work with me
          </Link>
          <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center font-semibold text-cream underline decoration-line decoration-2 underline-offset-4 hover:decoration-coral">
            WhatsApp
          </a>
        </Reveal>
      </Container>
    </section>
  );
}
