"use client";

import { m, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { processSteps } from "@/content/skills";
import { cn } from "@/lib/cn";

const WALK_SECONDS = 3.4;


export function Process() {
  const track = useRef<HTMLDivElement>(null);
  const inView = useInView(track, { once: true, amount: 0.35 });
  const reduce = useReducedMotion();
  const go = inView || reduce;

  return (
    <section id="lead" aria-labelledby="lead-title" className="overflow-hidden border-y border-line bg-ink-2 py-[clamp(72px,9vw,128px)]">
      <Container>
        <SectionHeader
          id="lead-title"
          eyebrow="How I lead"
          title="From the client workshop to the store release."
          intro="What a sprint looks like when I own a module."
        />
        <div ref={track} className="relative">
          <div aria-hidden className="absolute inset-x-0 top-[22px] hidden h-[3px] rounded bg-line lg:block">
            <m.div
              className="h-full origin-left rounded bg-coral"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: go ? 1 : 0 }}
              transition={{ duration: reduce ? 0 : WALK_SECONDS, ease: [0.45, 0, 0.2, 1] }}
            />
          </div>
          <ol className="grid gap-0 border-l-[3px] border-line pl-7 lg:grid-cols-5 lg:gap-5 lg:border-l-0 lg:pl-0 lg:pt-16">
            {processSteps.map((step, i) => (
              <m.li
                key={step.title}
                className={cn(
                  "relative pb-8 lg:pb-0 lg:pt-5",
                  "before:absolute before:-left-[39px] before:top-1 before:size-[18px] before:rounded-full before:border-[3px] before:transition-all before:duration-500 lg:before:-top-[42px] lg:before:left-0",
                  go ? "before:border-coral before:bg-coral" : "before:border-line before:bg-ink-2",
                )}
                initial={false}
                animate={{ y: go ? 0 : 10 }}
                transition={{ duration: 0.5, delay: reduce ? 0 : 0.2 + i * 0.7 }}
              >
                <span className="text-[15px] font-bold text-coral">Step {i + 1}</span>
                <h3 className="font-display mb-2 mt-1.5 text-2xl font-semibold">{step.title}</h3>
                <p className="text-base text-soft">{step.detail}</p>
              </m.li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
