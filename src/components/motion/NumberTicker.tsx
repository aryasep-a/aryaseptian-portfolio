"use client";

import { useEffect, useMemo, useRef } from "react";

type Props = {
  value: string;
  className?: string;
};

type ParsedTicker = {
  target: number;
  decimals: number;
  decimalSeparator: "." | ",";
  suffix: string;
};

function parseTicker(value: string): ParsedTicker | null {
  const trimmed = value.trim();
  const match = trimmed.match(/^(\d[\d.,]*)([^\d/]*)$/);
  if (!match) return null;

  const core = match[1];
  const suffix = match[2];
  const hasDot = core.includes(".");
  const hasComma = core.includes(",");
  let decimalSeparator: "." | "," | null = null;

  if (hasDot && hasComma) {
    decimalSeparator =
      core.lastIndexOf(".") > core.lastIndexOf(",") ? "." : ",";
  } else if (hasDot) {
    const parts = core.split(".");
    decimalSeparator =
      parts.length === 2 && parts[1].length <= 2 ? "." : null;
  } else if (hasComma) {
    const parts = core.split(",");
    decimalSeparator =
      parts.length === 2 && parts[1].length <= 2 ? "," : null;
  }

  if (decimalSeparator) {
    const [integer, decimal] = core.split(decimalSeparator);
    const target = Number(`${integer}.${decimal}`);
    if (!Number.isFinite(target)) return null;
    return {
      target,
      decimals: decimal.length,
      decimalSeparator,
      suffix,
    };
  }

  if (core.includes(".") || core.includes(",")) return null;
  const target = Number(core);
  if (!Number.isFinite(target)) return null;
  return { target, decimals: 0, decimalSeparator: ".", suffix };
}

function formatTicker(
  value: number,
  decimals: number,
  decimalSeparator: "." | ",",
  suffix: string,
) {
  const fixed = value.toFixed(decimals);
  const [integer, decimal] = fixed.split(".");
  return `${decimal ? `${integer}${decimalSeparator}${decimal}` : integer}${suffix}`;
}

export function NumberTicker({ value, className }: Props) {
  const animatedRef = useRef<HTMLSpanElement>(null);
  const parsed = useMemo(() => parseTicker(value), [value]);

  useEffect(() => {
    const element = animatedRef.current;
    if (!element || !parsed) return;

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

      const duration = 1100;
      const startedAt = performance.now();

      const tick = (now: number) => {
        const progress = Math.min(1, (now - startedAt) / duration);
        const eased = 1 - (1 - progress) ** 7;
        const current = parsed.target * eased;
        element.textContent = formatTicker(
          current,
          parsed.decimals,
          parsed.decimalSeparator,
          parsed.suffix,
        );
        if (progress < 1) {
          frame = requestAnimationFrame(tick);
        } else {
          element.textContent = value;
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
  }, [parsed, value]);

  if (!parsed) {
    return <span className={className}>{value}</span>;
  }

  return (
    <span
      className={className}
      aria-label={value}
      style={{
        display: "inline-block",
        fontVariantNumeric: "tabular-nums",
        minWidth: `${Array.from(value).length}ch`,
      }}
    >
      <span aria-hidden="true" ref={animatedRef}>
        {value}
      </span>
    </span>
  );
}