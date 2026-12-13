"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Returns a ref for the element that holds the crab, and a pupil offset
 * (in SVG units) that points toward the pointer.
 */
export function useEyeFollow<T extends HTMLElement>(max = 6) {
  const ref = useRef<T>(null);
  const [look, setLook] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) return;
        const cx = r.left + r.width * 0.47;
        const cy = r.top + r.height * 0.3;
        const angle = Math.atan2(e.clientY - cy, e.clientX - cx);
        const reach = Math.min(1, Math.hypot(e.clientX - cx, e.clientY - cy) / 300) * max;
        setLook({ x: Math.cos(angle) * reach, y: Math.sin(angle) * reach });
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, [max]);

  return { ref, look };
}
