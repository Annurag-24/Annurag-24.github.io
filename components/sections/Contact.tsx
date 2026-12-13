"use client";

import { useState } from "react";
import { LiveCrab } from "@/components/mascot/LiveCrab";
import { Container } from "@/components/ui/Container";
import { MagneticLink } from "@/components/ui/MagneticLink";
import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/content/profile";
import { whatsappUrl } from "@/lib/contact";

export function Contact() {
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
    <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden py-[clamp(96px,12vw,170px)] text-center">
      <div
        aria-hidden
        className="absolute left-1/2 top-[55%] -z-10 aspect-square w-[min(1000px,140vw)] -translate-x-1/2 -translate-y-1/2 animate-breathe rounded-full bg-[radial-gradient(circle,rgb(255_106_77/0.34),rgb(255_106_77/0.08)_40%,transparent_65%)]"
      />
      <Container>
        <Reveal>
          <LiveCrab waving className="mx-auto mb-2.5 w-[clamp(150px,18vw,220px)]" />
        </Reveal>
        <Reveal delay={0.1}>
          <h2 id="contact-title" className="font-display text-[clamp(3rem,8.4vw,8rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
            Let&apos;s build the
            <br />
            next one.
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mx-auto mb-9 mt-6 max-w-[34em] text-[clamp(1.1rem,1.5vw,1.3rem)] text-soft">
            {profile.freelance.status}: a new app, an app that needs rescuing, or the API and admin panel behind it. {profile.freelance.detail}
          </p>
        </Reveal>
        <Reveal delay={0.3} className="flex flex-wrap justify-center gap-3">
          <MagneticLink href="/hire-flutter-react-native-developer/#brief" variant="solid">
            Send a project brief
          </MagneticLink>
          <MagneticLink href={whatsappUrl()}>WhatsApp me</MagneticLink>
          <MagneticLink href={`mailto:${profile.email}?subject=Project%20inquiry`}>Email me</MagneticLink>
          {profile.links.map((l) => (
            <MagneticLink key={l.href} href={l.href}>
              {l.label}
            </MagneticLink>
          ))}
        </Reveal>
        <Reveal delay={0.4} className="mt-7 flex flex-wrap items-center justify-center gap-3 text-lg font-semibold">
          <span>{profile.email}</span>
          <button
            type="button"
            onClick={copy}
            className="min-h-11 rounded-full border border-line bg-cream/5 px-4 text-[15px] font-semibold transition-colors hover:border-coral"
          >
            {copied === "done" ? "Copied" : copied === "failed" ? "Select the address to copy" : "Copy email"}
          </button>
        </Reveal>
      </Container>
    </section>
  );
}
