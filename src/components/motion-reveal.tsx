"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

type RevealArticleProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
};

export function RevealArticle({
  children,
  className,
  delay = 0,
  y = 16,
}: RevealArticleProps) {
  const reduce = useReducedMotion();

  const variants: Variants = {
    hidden: reduce ? { opacity: 1, y: 0 } : { opacity: 0, y },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduce ? 0 : 0.65,
        delay: reduce ? 0 : delay,
        ease,
      },
    },
  };

  return (
    <motion.article className={className} variants={variants}>
      {children}
    </motion.article>
  );
}

export function Stagger({
  children,
  className,
  stagger = 0.055,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
}) {
  const reduce = useReducedMotion();

  const variants: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: reduce ? 0 : stagger,
        delayChildren: reduce ? 0 : delay,
      },
    },
  };

  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.12, margin: "0px 0px -6% 0px" }}
    >
      {children}
    </motion.div>
  );
}

export function TextReveal({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");

  return (
    <h2 className={className}>
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          className="word"
          initial={reduce ? false : { opacity: 0, y: 0.35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{
            duration: reduce ? 0 : 0.45,
            delay: reduce ? 0 : index * 0.025,
            ease,
          }}
        >
          {word}
          {" "}
        </motion.span>
      ))}
    </h2>
  );
}