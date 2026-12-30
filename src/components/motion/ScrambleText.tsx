"use client";

import { useEffect, useRef } from "react";

type Props = {
  text: string;
  className?: string;
};

const RANDOM_CHARS =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_[ ]#".replace(/\s/g, "");

export function ScrambleText({ text, className }: Props) {
  const animatedRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = animatedRef.current;
    if (!element) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) return;

    let frame = 0;
    let started = false;
    let observer: IntersectionObserver | null = null;

    const run = () => {
      if (started) return;
      started = true;
      observer?.disconnect();
      observer = null;

      const duration = 380;
      const startedAt = performance.now();
      const total = Array.from(text).length;

      const tick = (now: number) => {
        const progress = Math.min(1, (now - startedAt) / duration);
        let output = "";
        for (let index = 0; index < total; index += 1) {
          const source = Array.from(text)[index];
          if (source === " ") {
            output += " ";
          } else if (index / total <= progress) {
            output += source;
          } else {
            output += RANDOM_CHARS[Math.floor(Math.random() * RANDOM_CHARS.length)];
          }
        }
        element.textContent = output;
        if (progress < 1) {
          frame = requestAnimationFrame(tick);
        } else {
          element.textContent = text;
        }
      };

      frame = requestAnimationFrame(tick);
    };

    observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) run();
      },
      { threshold: 0.35 },
    );
    observer.observe(element);

    return () => {
      started = false;
      cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, [text]);

  return (
    <span className={className} aria-label={text} style={{ display: "inline-block" }}>
      <span aria-hidden="true" ref={animatedRef}>
        {text}
      </span>
    </span>
  );
}