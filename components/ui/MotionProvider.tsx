"use client";

import { LazyMotion, type FeatureBundle } from "motion/react";
import type { ReactNode } from "react";

const loadFeatures = () => import("motion/react").then((mod): FeatureBundle => mod.domAnimation);

export function MotionProvider({ children }: { children: ReactNode }) {
  return <LazyMotion features={loadFeatures}>{children}</LazyMotion>;
}
