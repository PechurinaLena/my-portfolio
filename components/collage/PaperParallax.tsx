"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

export function PaperParallax({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();

  const y = useTransform(scrollY, (v) => (reduceMotion ? 0 : v * 0.3));

  return (
    <div className="relative min-h-full">
      <motion.div
        className="pointer-events-none fixed inset-0 -z-10 bg-paper paper-grain"
        style={{ y }}
        aria-hidden
      />
      {children}
    </div>
  );
}
