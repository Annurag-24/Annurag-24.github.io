"use client";

import { m, useScroll, useSpring } from "motion/react";
import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader, Tag } from "@/components/ui/SectionHeader";
import { education, roles, sideRoles } from "@/content/experience";
import { cn } from "@/lib/cn";

export function Experience({ resume }: { resume: ReactNode }) {
  const timeline = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: timeline, offset: ["start 70%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="experience" aria-labelledby="experience-title" className="py-[clamp(72px,9vw,128px)]">
      <Container>
        <SectionHeader
          id="experience-title"
          eyebrow="Experience"
          title="From intern to module lead in three years."
          intro="Two companies, four roles, and a steady move from writing features to owning delivery."
        />
        <div className="mb-10 flex flex-wrap items-center gap-4">
          {resume}
          <span className="text-[15px] text-soft">The full resume as a PDF, with every role and date below.</span>
          <Link href="/experience/" className="font-semibold text-cream underline decoration-coral underline-offset-4 hover:text-coral">
            Experience in full
          </Link>
        </div>
        <div className="relative pl-9 sm:pl-12">
          <div aria-hidden className="absolute bottom-2 left-2.5 top-2 w-[3px] rounded bg-line">
            <m.div
              className="h-full origin-top rounded bg-gradient-to-b from-coral to-sage "
              style={{ scaleY: fill }}
            />
          </div>
          <ol ref={timeline}>
            {roles.map((role) => (
              <Reveal as="li" key={role.id}>
                <article className="relative grid gap-x-9 gap-y-3 border-b border-line py-7 md:grid-cols-[12rem_minmax(0,1fr)_minmax(0,1.5fr)]">
                  <span
                    aria-hidden
                    className={cn(
                      "absolute -left-[33px] top-[34px] size-[17px] rounded-full border-[3px] sm:-left-[45px]",
                      role.current ? "border-coral bg-coral shadow-[0_0_0_6px_rgb(194_56_26/0.18)]" : "border-line bg-ink",
                    )}
                  />
                  <time className={cn("font-semibold tabular-nums", role.current ? "text-coral" : "text-soft")}>{role.period}</time>
                  <div>
                    <h3 className="font-display text-2xl font-semibold">{role.title}</h3>
                    <span className="mt-1.5 block text-base text-soft">
                      {role.company}, {role.location}
                    </span>
                  </div>
                  <ul className="list-disc space-y-1.5 pl-[18px] text-base text-soft marker:text-coral">
                    {role.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </ol>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[2fr_1fr]">
          <Reveal>
            <h3 className="font-display mb-3.5 text-[28px] font-semibold">Alongside</h3>
            <ul>
              {sideRoles.map((r) => (
                <li key={r.title} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-5 gap-y-1 border-t border-line py-4">
                  <b className="font-semibold">{r.title}</b>
                  <time className="text-right text-[15px] text-soft tabular-nums">{r.period}</time>
                  <span className="text-base text-soft">
                    {r.org}. {r.detail}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.15} className="self-start rounded-[28px] border border-sage/30 bg-gradient-to-br from-sage/15 to-sage/5 p-8">
            <Tag>Education</Tag>
            <b className="font-display mb-2 mt-2.5 block text-[22px] font-semibold leading-tight">{education.degree}</b>
            <span className="text-soft">
              {education.school}, {education.period}
            </span>
            <span className="font-display mt-5 block text-7xl font-bold leading-none tracking-[-0.05em] text-sage">{education.cgpa}</span>
            <span className="text-soft">CGPA out of 10</span>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
