"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Fragment, type ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

type RevealArticleProps = {
  children: ReactNode;
  className?: string;
  y?: number;
};

export function RevealArticle({
  children,
  className,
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
      viewport={{ once: true, amount: "some", margin: "0px 0px -6% 0px" }}
    >
      {children}
    </motion.div>
  );
}

export function TextReveal({
  text,
  className,
  id,
}: {
  text: string;
  className?: string;
  id?: string;
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");

  return (
    <h2 id={id} className={className}>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <motion.span
            className="word"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{
              duration: reduce ? 0 : 0.45,
              delay: reduce ? 0 : index * 0.025,
              ease,
            }}
          >
            {word}
          </motion.span>
          {index < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </h2>
  );
}