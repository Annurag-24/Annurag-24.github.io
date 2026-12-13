"use client";

import { motion, useReducedMotion } from "motion/react";
import { useIntroDone } from "@/components/chrome/Intro";
import { LiveCrab } from "@/components/mascot/LiveCrab";
import { MagneticLink } from "@/components/ui/MagneticLink";
import { profile } from "@/content/profile";

const ORBIT_POSITIONS = [
  "top-[8%] left-[4%]",
  "top-[4%] right-[12%]",
  "top-[42%] -left-[2%]",
  "top-[34%] -right-[1%]",
  "bottom-[24%] left-[2%]",
];

/** Deterministic star field so server and client render the same markup. */
const STARS = (() => {
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: 46 }, () => ({
    left: `${(rnd() * 100).toFixed(2)}%`,
    top: `${(rnd() * 100).toFixed(2)}%`,
    delay: `-${(rnd() * 4).toFixed(2)}s`,
    duration: `${(3 + rnd() * 4).toFixed(1)}s`,
  }));
})();

export function Hero() {
  const ready = useIntroDone();
  const reduce = useReducedMotion();
  // Text is always painted (good LCP and crawlable); the intro only adds motion.
  const show = reduce || ready;

  return (
    <section id="top" className="relative isolate mx-auto grid min-h-svh overflow-x-clip max-w-[1440px] items-center gap-6 px-4 pb-16 pt-28 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:px-10">
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
        {STARS.map((s, i) => (
          <i
            key={i}
            className="absolute size-[3px] rounded-full bg-cream opacity-15"
            style={{ left: s.left, top: s.top, animation: `twinkle ${s.duration} ease-in-out ${s.delay} infinite` }}
          />
        ))}
      </div>

      <div>
        {/* The H1 carries the name and role; the slogan below is display text. */}
        <motion.h1
          className="inline-flex items-center gap-2.5 text-[15px] font-semibold text-soft"
          initial={false}
          animate={{ y: show ? 0 : 16 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <span className="size-2 animate-ping-soft rounded-full bg-coral" aria-hidden />
          {profile.name}, {profile.headlineRole}
        </motion.h1>
        <p className="font-display mt-6 text-[clamp(3.1rem,7.2vw,6.6rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
          {profile.headline.map((line, i) => (
            <motion.span
              key={line}
              className={i === profile.headline.length - 1 ? "block text-coral" : "block"}
              initial={false}
              animate={{ y: show ? 0 : "0.35em" }}
              transition={{ duration: 1, delay: 0.15 + i * 0.1, ease: [0.2, 0.8, 0.2, 1] }}
            >
              {line}{" "}
            </motion.span>
          ))}
        </p>
        <motion.div initial={false} animate={{ y: show ? 0 : 24 }} transition={{ duration: 0.9, delay: 0.6 }}>
          <p className="mb-8 mt-7 max-w-[33em] text-[clamp(1.1rem,1.5vw,1.3rem)] text-soft">{profile.intro}</p>
          <div className="flex flex-wrap gap-3">
            <MagneticLink href="/hire-flutter-react-native-developer/" variant="solid">Hire me for a project</MagneticLink>
            <MagneticLink href="#work">See selected work</MagneticLink>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-soft">
            {[profile.freelance.status, profile.location, profile.workMode].map((m) => (
              <li key={m} className="flex items-center gap-2 before:size-1.5 before:rounded-full before:bg-sage before:content-['']">
                {m}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      <div className="relative mx-auto grid aspect-square w-full max-w-[560px] place-items-center lg:max-h-[76vh]" data-cursor="grow">
        <div aria-hidden className="absolute inset-[6%] -z-10 animate-breathe rounded-full bg-[radial-gradient(circle,rgb(255_106_77/0.42)_0%,rgb(255_106_77/0.12)_38%,transparent_68%)]" />
        <div aria-hidden className="absolute inset-[8%] animate-spin-slow rounded-full border border-dashed border-cream/15" />
        <div aria-hidden className="absolute inset-[20%] animate-spin-slow rounded-full border border-dashed border-coral/25 [animation-direction:reverse] [animation-duration:40s]" />
        <motion.div
          className="grid w-full place-items-center"
          initial={false}
          animate={{ scale: show ? 1 : 0.85, y: show ? 0 : 30 }}
          transition={{ type: "spring", stiffness: 120, damping: 12, delay: 0.2 }}
        >
          <LiveCrab phone dash title="Dart, a coral crab mascot, holding a phone" className="w-[78%] drop-shadow-[0_30px_40px_rgb(0_0_0/0.5)]" />
        </motion.div>
        {profile.orbit.map((label, i) => (
          <span
            key={label}
            className={`absolute animate-float whitespace-nowrap rounded-full border border-line bg-card/85 px-4 py-2 text-[15px] font-semibold shadow-[0_10px_30px_-10px_rgb(0_0_0/0.6)] backdrop-blur ${ORBIT_POSITIONS[i]}`}
            style={{ animationDelay: `-${i + 1}s` }}
          >
            <span className={`mr-2 inline-block size-2 rounded-full align-[1px] ${i % 2 ? "bg-sage" : "bg-coral"}`} />
            {label}
          </span>
        ))}
        <div className="absolute bottom-[2%] right-[2%] max-w-[270px] rounded-2xl border border-line bg-card/90 px-[18px] py-4 shadow-[0_20px_50px_-20px_#000] backdrop-blur-md max-lg:relative max-lg:bottom-auto max-lg:right-auto max-lg:mt-2">
          <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-sage">
            <span className="size-2 animate-ping-soft rounded-full bg-[#3ddc84]" />
            Now
          </span>
          <b className="font-display mb-1 mt-1.5 block text-lg font-semibold leading-tight">{profile.now.title}</b>
          <small className="block text-sm leading-snug text-soft">{profile.now.detail}</small>
        </div>
      </div>
    </section>
  );
}
