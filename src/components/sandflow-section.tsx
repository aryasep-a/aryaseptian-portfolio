"use client";

import { Suspense } from "react";
import { SandflowModel } from "./sandflow-model";

export function SandflowSection() {
  return (
    <section className="section seed-section" aria-labelledby="sandflow-title">
      <div className="seed-copy">
        <p className="kicker">ASSET / Sandflow</p>
        <h2 id="sandflow-title">3D dari kode, bukan dari konsep.</h2>
        <p className="seed-lede">
          Model di samping dihasilkan oleh program 3D Sandflow lalu diexport ke
          GLB. Ini contoh nyata: geometri, material, dan pose berasal dari
          kode, bukan dari gambar statis.
        </p>
        <ol className="seed-steps">
          <li>
            <strong>Program</strong>
            <span>Skrip Python yang membangun assembly, part, dan joint.</span>
          </li>
          <li>
            <strong>Export</strong>
            <span>GLB untuk web, viewer, atau engine.</span>
          </li>
          <li>
            <strong>Interaksi</strong>
            <span>Orbit kursor/touch; model dimuat saat section dibuka.</span>
          </li>
        </ol>
        <p className="seed-note">
          <a href="https://github.com/Sandflow-ai/sand3d" rel="noreferrer">
            Sandflow-ai/sand3d (Apache-2.0) ↗
          </a>{" "}
          · asset <code>asm_seat.glb</code> dari contoh repository.
        </p>
      </div>
      <div className="seed-visual">
        <Suspense fallback={<div className="seed-fallback" aria-hidden="true" />}>
          <SandflowModel />
        </Suspense>
      </div>
      <p className="seed-caption">
        Asset 3D: <code>asm_seat.glb</code> dari Sandflow-ai/sand3d (Apache-2.0).
        Tanpa JavaScript, lihat teks dan tautan di samping.
      </p>
    </section>
  );
}