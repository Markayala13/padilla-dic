"use client";

import { LazyMotion } from "framer-motion";

const loadFeatures = () => import("@/lib/motionFeatures").then((mod) => mod.default);

/**
 * Components use the lightweight `m` element (imported as `motion`); the
 * animation engine loads in a separate file after the first paint. Same
 * animations, less JavaScript up front. `strict` flags any full `motion` use.
 */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      {children}
    </LazyMotion>
  );
}
