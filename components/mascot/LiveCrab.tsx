"use client";

import { Crab, type CrabProps } from "./Crab";
import { useEyeFollow } from "./useEyeFollow";

/** Dart with eyes that follow the pointer. */
export function LiveCrab({ className, ...props }: Omit<CrabProps, "look"> & { className?: string }) {
  const { ref, look } = useEyeFollow<HTMLDivElement>();
  return (
    <div ref={ref} className={className}>
      <Crab {...props} look={look} />
    </div>
  );
}
