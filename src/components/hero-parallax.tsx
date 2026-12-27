"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

export function HeroParallax({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -28]);

  return (
    <motion.div
      style={{ y: reduce ? 0 : y }}
      aria-hidden={children ? undefined : true}
    >
      {children}
    </motion.div>
  );
}