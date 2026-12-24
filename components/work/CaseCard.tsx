"use client";

import Link from "next/link";
import type { PointerEvent } from "react";
import { Chip } from "@/components/ui/Chip";
import { Reveal } from "@/components/ui/Reveal";
import type { CaseStudy } from "@/content/types";
import { cn } from "@/lib/cn";
import { workPath } from "@/lib/routes";
import { MockScreen } from "./Mocks";

/** A case study card with a pointer-following coral spotlight. */
export function CaseCard({
  study,
  delay = 0,
  wide = study.featured ?? false,
}: {
  study: CaseStudy;
  delay?: number;
  /** Spans both columns with a side-by-side layout. Defaults to the study's featured flag. */
  wide?: boolean;
}) {
  const onMove = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <Reveal as="article" delay={delay} className={cn(wide && "md:col-span-2")}>
      <div
        onPointerMove={onMove}
        className={cn(
          "group relative flex h-full flex-col overflow-hidden rounded-[30px] border border-line bg-card has-[:focus-visible]:border-coral has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-coral transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-coral/45",
          "before:pointer-events-none before:absolute before:inset-0 before:z-10 before:bg-[radial-gradient(420px_circle_at_var(--mx,50%)_var(--my,0%),rgb(194_56_26/0.14),transparent_60%)] before:opacity-0 before:transition-opacity before:duration-300 hover:before:opacity-100",
          wide && "md:flex-row",
        )}
      >
        <MockScreen
          kind={study.mock}
          className={cn("border-b border-line", wide ? "" : "h-[300px]", wide && "md:min-h-[340px] md:flex-[1.1] md:border-b-0 md:border-r")}
        />
        <div className={cn("flex flex-1 flex-col gap-3 p-6 sm:p-8", wide && "md:justify-center md:p-10")}>
          <span className="text-sm font-semibold text-coral">{study.domain}</span>
          <h3 className="font-display text-[clamp(1.6rem,2.4vw,2.2rem)] font-semibold leading-tight tracking-[-0.03em]">
            <Link href={workPath(study.slug)} className="after:absolute after:inset-0 after:z-20 focus-visible:outline-none">
              {study.title}
            </Link>
          </h3>
          <p className="text-soft">{study.summary}</p>
          <div className="flex flex-wrap gap-2">
            {study.stack.map((t) => (
              <Chip key={t}>{t}</Chip>
            ))}
          </div>
          <div className="mt-auto space-y-1.5 border-t border-line pt-4 text-[15px] text-soft">
            <p>
              <strong className="font-semibold text-coral">My role: </strong>
              {study.role}
            </p>
            <p>
              <strong className="font-semibold text-coral">Key decision: </strong>
              {study.page.decisions[0].title}
            </p>
          </div>
          <span className="text-[15px] font-semibold text-cream transition-colors group-hover:text-coral" aria-hidden>
            Read the case study
          </span>
        </div>
      </div>
    </Reveal>
  );
}
