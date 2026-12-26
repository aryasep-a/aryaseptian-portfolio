"use client";

import { useState } from "react";

const stages = [
  {
    number: "01",
    label: "Decide",
    title: "Batas & kriteria",
    detail:
      "Tetapkan scope, kuota, dan kriteria gagal sebelum menulis kode. Jika 0.5B–1.5B+ tidak masuk kuota, jangan kejut; turun tangga.",
    artifact: "Scope + batas + kriteria gagal",
  },
  {
    number: "02",
    label: "Build",
    title: "Slice vertikal",
    detail:
      "Bangun satu jalur minimal: data → model/tokenizer → eval → arsitektur. Hindari membangun semua sekaligus.",
    artifact: "Artifact pertama yang bisa diuji",
  },
  {
    number: "03",
    label: "Measure",
    title: "Ukur & audit",
    detail:
      "Evaluasi, throughput, latency, audit, dan failure mode. Bandingkan dengan baseline; tulis angka dan batasnya.",
    artifact: "Angka + temuan + batas",
  },
  {
    number: "04",
    label: "Cut",
    title: "Kill / pivot",
    detail:
      "Kalau lanjut lebih mahal daripada berganti, archive/drop. Putuskan dengan biaya peluang, bukan sunk cost.",
    artifact: "Archive / drop / repretrain",
  },
  {
    number: "05",
    label: "Ship",
    title: "Publik & loop",
    detail:
      "Terbitkan artifact publik atau dokumentasi privasi. Perbarui living decision, lalu mulai siklus berikutnya.",
    artifact: "Artifact publik / keputusan hidup",
  },
];

export function LayerBoard() {
  const [stage, setStage] = useState(0);
  const active = stages[stage];

  return (
    <div className="layer-board">
      <div className="layer-track" role="group" aria-label="Siklus build sheet">
        {stages.map((item, index) => (
          <button
            key={item.number}
            type="button"
            className={index === stage ? "layer-step is-active" : "layer-step"}
            aria-pressed={index === stage}
            onClick={() => setStage(index)}
          >
            <span className="layer-number">{item.number}</span>
            <span className="layer-label">{item.label}</span>
          </button>
        ))}
      </div>

      <div className="layer-panel" aria-live="polite">
        <p className="layer-kicker">Siklus 01 / build sheet</p>
        <div className="layer-topline">
          <span>{active.number}</span>
          <span>{active.label}</span>
        </div>
        <h3>{active.title}</h3>
        <p>{active.detail}</p>
        <p className="layer-artifact">
          <span>Artifact</span>
          {active.artifact}
        </p>
      </div>
    </div>
  );
}