"use client";

import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { Crab } from "@/components/mascot/Crab";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/SectionHeader";

const PARTS = [
  { title: "Two claws", body: "One for mobile, one for web. Most of my projects need both at once.", icon: "M7 4a5 5 0 1 0 4 8M17 4a5 5 0 1 1-4 8" },
  { title: "Eyes on stalks", body: "Code review from two angles: does it work, and will the next person understand it?", icon: "M8 12v6M16 12v6M7 4.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7M17 4.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7" },
  { title: "The sideways dash", body: "Moving across platforms without starting over each time.", icon: "M3 8h8M2 12h10M3 16h8M15 8l5 4-5 4" },
];

/** "Why a crab": Dart walks across a beach in step with the scroll. */
export function Story() {
  const beach = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: beach, offset: ["start end", "end start"] });
  const left = useTransform(scrollYProgress, (p) => `calc(${(p * 100).toFixed(2)}% - ${(p * 180).toFixed(0)}px)`);
  const [walking, setWalking] = useState(false);
  const timer = useRef<number>(0);

  useMotionValueEvent(scrollYProgress, "change", () => {
    setWalking(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setWalking(false), 180);
  });

  return (
    <section id="dart" aria-labelledby="dart-title" className="py-[clamp(72px,9vw,128px)]">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <div
            ref={beach}
            className="relative h-[clamp(320px,38vw,480px)] overflow-hidden rounded-[32px] border border-line bg-[radial-gradient(circle_at_70%_20%,rgb(255_106_77/0.35),transparent_50%),linear-gradient(180deg,#1b1d24_0%,#14151b_62%,#2a2420_62%,#221d1a_100%)]"
          >
            <small className="absolute left-5 top-4 text-sm font-semibold text-soft">Scroll to walk Dart</small>
            <div className="absolute right-[16%] top-[14%] size-[90px] rounded-full bg-coral shadow-[0_0_80px_20px_rgb(255_106_77/0.35)]" />
            <div className="absolute -inset-x-[10%] top-[54%] h-6 rounded-[50%] border-t-[3px] border-sage/45" />
            <div className="absolute -inset-x-[10%] top-[58%] h-6 rounded-[50%] border-t-[3px] border-sage/25" />
            <div className="absolute inset-x-0 bottom-[7%] h-1.5 bg-[radial-gradient(circle,rgb(244_239_230/0.18)_2px,transparent_2.5px)] bg-[length:22px_6px]" />
            <motion.div className="absolute bottom-[9%] w-[clamp(130px,15vw,180px)]" style={{ left }}>
              <Crab walking={walking} />
            </motion.div>
          </div>
        </Reveal>
        <div>
          <Reveal>
            <Tag>Meet Dart</Tag>
            <h2 id="dart-title" className="font-display mt-4 text-[clamp(2.25rem,4.6vw,4rem)] font-semibold leading-[1.04] tracking-[-0.03em]">
              Why a crab watches over my work.
            </h2>
            <p className="mb-8 mt-5 text-[clamp(1.1rem,1.5vw,1.3rem)] text-soft">
              Crabs move sideways, which is how I build: one codebase that crosses Android, iOS and the web. Dart is named after the language
              Flutter runs on, and he never ships anything he hasn&apos;t looked at twice.
            </p>
          </Reveal>
          <ul className="grid gap-3.5">
            {PARTS.map((p, i) => (
              <Reveal as="li" key={p.title} delay={0.1 + i * 0.1}>
                <div className="grid grid-cols-[52px_minmax(0,1fr)] items-start gap-4 rounded-[20px] border border-line bg-card p-[18px] transition-[border-color,transform] duration-300 hover:translate-x-2 hover:border-coral/50">
                  <span className="grid size-[52px] place-items-center rounded-[14px] bg-coral/10">
                    <svg viewBox="0 0 24 24" className="w-7 fill-none stroke-coral stroke-[2.4] [stroke-linecap:round]" aria-hidden>
                      <path d={p.icon} />
                    </svg>
                  </span>
                  <div>
                    <b className="font-display mb-1 block text-xl font-semibold">{p.title}</b>
                    <p className="text-base text-soft">{p.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
