"use client";

import { motion, useReducedMotion } from "motion/react";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "article";
};

/**
 * Lifts its children into place the first time they scroll into view.
 *
 * Progressive enhancement: the server renders content fully visible, so
 * crawlers that don't run JavaScript (and users before hydration) see
 * everything. Only blocks that start below the fold are hidden on mount,
 * before the browser paints, and then animated in.
 */
export function Reveal({ children, delay = 0, className, as = "div" }: RevealProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [armed, setArmed] = useState(false);

  useLayoutEffect(() => {
    if (reduce || !ref.current) return;
    const below = ref.current.getBoundingClientRect().top > window.innerHeight * 0.92;
    // Hide before first paint only for content the reader hasn't reached yet.
    if (below) setArmed(true);
  }, [reduce]);

  const Tag = motion[as];
  return (
    <Tag
      ref={ref as never}
      className={className}
      initial={false}
      animate={armed ? undefined : { opacity: 1, y: 0 }}
      style={armed ? { opacity: 0, y: 32 } : undefined}
      whileInView={armed ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.8, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </Tag>
  );
}
