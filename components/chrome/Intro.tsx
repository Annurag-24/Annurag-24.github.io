"use client";

import { AnimatePresence, motion } from "motion/react";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { Crab } from "@/components/mascot/Crab";

const IntroContext = createContext(false);

/** True once the loading screen has lifted, so the hero can animate in. */
export function useIntroDone() {
  return useContext(IntroContext);
}

const DURATION_MS = 1600;

export function IntroProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => setDone(true));
      return () => cancelAnimationFrame(id);
    }
    let frame = 0;
    let timer = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(100, Math.round(((now - start) / DURATION_MS) * 100));
      setProgress(p);
      if (p < 100) frame = requestAnimationFrame(tick);
      else timer = window.setTimeout(() => setDone(true), 450);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
  }, []);

  const awake = progress >= 100;

  return (
    <IntroContext.Provider value={done}>
      <AnimatePresence>
        {!done && (
          <motion.div
            key="loader"
            aria-hidden
            className="fixed inset-0 z-[100] grid place-content-center justify-items-center gap-1.5 bg-ink"
            exit={{ y: "-100%", transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }}
          >
            <div className="relative h-11 w-28" aria-hidden>
              {!awake &&
                [0, 0.6, 1.2].map((d, i) => (
                  <motion.span
                    key={d}
                    className="font-display absolute bottom-0 left-[60%] font-bold text-coral"
                    style={{ fontSize: 20 - i * 3 }}
                    initial={{ opacity: 0, x: 0, y: 0 }}
                    animate={{ opacity: [0, 1, 0], x: 26, y: -40 }}
                    transition={{ duration: 1.8, delay: d, repeat: Infinity, ease: "easeOut" }}
                  >
                    z
                  </motion.span>
                ))}
            </div>
            <Crab sleeping={!awake} className="w-[min(250px,60vw)]" />
            <p className="font-display mt-1.5 text-3xl font-semibold tracking-tight">{awake ? "Dart is up" : "Waking Dart"}</p>
            <div className="mt-1.5 h-[3px] w-44 overflow-hidden rounded bg-line">
              <div className="h-full bg-coral" style={{ width: `${progress}%` }} />
            </div>
            <output className="text-[15px] font-semibold tracking-wide text-soft tabular-nums">
              {String(progress).padStart(2, "0")}%
            </output>
          </motion.div>
        )}
      </AnimatePresence>
      {children}
    </IntroContext.Provider>
  );
}
