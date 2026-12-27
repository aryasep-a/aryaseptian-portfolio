"use client";

import { useEffect, useRef } from "react";

type Dust = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  a: number;
};

export function BackgroundCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let frame = 0;
    let dust: Dust[] = [];

    const seedDust = () => {
      const count = width < 760 ? 32 : 80;
      dust = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.08,
        vy: (Math.random() - 0.5) * 0.08,
        r: Math.random() * 1.2 + 0.4,
        a: Math.random() * 0.38 + 0.16,
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedDust();
    };

    const paint = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      const glowX = width * (0.5 + Math.sin(time * 0.000018) * 0.16);
      const glowY = height * (0.42 + Math.cos(time * 0.000015) * 0.12);
      const wash = ctx.createRadialGradient(
        glowX,
        glowY,
        0,
        glowX,
        glowY,
        Math.max(width, height) * 0.8,
      );
      wash.addColorStop(0, "rgba(29,78,216,0.14)");
      wash.addColorStop(0.45, "rgba(29,78,216,0.03)");
      wash.addColorStop(1, "rgba(216,68,44,0.06)");
      ctx.fillStyle = wash;
      ctx.fillRect(0, 0, width, height);

      const step = 64;
      const offset = (time * 0.006) % step;
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(29,78,216,0.14)";
      ctx.beginPath();
      for (let x = -step; x < width + step; x += step) {
        const px = x - offset;
        ctx.moveTo(px, 0);
        ctx.lineTo(px, height);
      }
      for (let y = -step; y < height + step; y += step) {
        const py = y - offset * 0.6;
        ctx.moveTo(0, py);
        ctx.lineTo(width, py);
      }
      ctx.stroke();

      for (const p of dust) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;
        if (p.y < -20) p.y = height + 20;
        if (p.y > height + 20) p.y = -20;
        ctx.beginPath();
        ctx.fillStyle = `rgba(29,78,216,${p.a})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (time: number) => {
      paint(time);
      frame = requestAnimationFrame(loop);
    };

    const apply = () => {
      if (reduce.matches) {
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
        paint(0);
        return;
      }

      if (!frame) frame = requestAnimationFrame(loop);
    };

    resize();
    apply();
    window.addEventListener("resize", resize);
    reduce.addEventListener("change", apply);
    document.addEventListener("visibilitychange", apply);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      reduce.removeEventListener("change", apply);
      document.removeEventListener("visibilitychange", apply);
    };
  }, []);

  return <canvas ref={canvasRef} className="bg-canvas" aria-hidden="true" />;
}