"use client";

import { useState } from "react";

type BoardVariant = "workflow" | "system";

type Stage = {
  number: string;
  label: string;
  meta: string;
  metric: string;
  detail: string;
  artifact: string;
};

const variants: Record<
  BoardVariant,
  {
    head: string;
    aria: string;
    labels: string[];
    stages: Stage[];
  }
> = {
  workflow: {
    head: "Workflow board / 05 stages",
    aria: "Alur kerja umum",
    labels: ["BRIEF", "BUILD", "MEASURE", "CUT", "SHIP"],
    stages: [
      {
        number: "01",
        label: "Brief",
        meta: "masalah / user / batas",
        metric: "brief",
        detail:
          "Mulai dari masalah, siapa yang terpaksa, dan batas hasil. Kalau belum bisa diukur, belum ada keputusan.",
        artifact: "masalah → ukuran",
      },
      {
        number: "02",
        label: "Build",
        meta: "pipeline / code / data",
        metric: "build",
        detail:
          "Satu pipeline yang bisa diulang: input, langkah, dan output didefinisikan dengan jelas.",
        artifact: "pipeline reproducible",
      },
      {
        number: "03",
        label: "Measure",
        meta: "baseline / metrik / batas",
        metric: "measure",
        detail:
          "Setiap keputusan butuh baseline, metrik, dan kapan gagal. Tanpa itu, opini bukan evaluasi.",
        artifact: "baseline + metrik",
      },
      {
        number: "04",
        label: "Cut",
        meta: "scope / risiko / berhenti",
        metric: "cut",
        detail:
          "Buang bagian yang tidak menambah bukti. Berhenti lebih awal itu keputusan, bukan kalah.",
        artifact: "scope dipangkas",
      },
      {
        number: "05",
        label: "Ship",
        meta: "docs / artifact / monitor",
        metric: "ship",
        detail:
          "Documentation, artifact, dan catatan batas. Kalau tidak bisa diulang, anggap belum jadi.",
        artifact: "artifact + catatan",
      },
    ],
  },
  system: {
    head: "System board / 05 controls",
    aria: "Kontrol sistem kerja",
    labels: ["BUDGET", "COMPUTE", "CODE", "REVIEW", "SHIP"],
    stages: [
      {
        number: "01",
        label: "Budget",
        meta: "0 biaya / HP-only",
        metric: "0",
        detail:
          "Semua keputusan compute dihitung dari budget nol: Kaggle/Colab free tier, GitHub Actions, dan jatah waktu.",
        artifact: "0 / free tier",
      },
      {
        number: "02",
        label: "Compute",
        meta: "job kecil / batch / cut",
        metric: "free",
        detail:
          "Mulai dari job kecil, batch kalau perlu, dan cut cepat saat kuota atau waktu mulai ngerusak.",
        artifact: "job kecil → batch",
      },
      {
        number: "03",
        label: "Code",
        meta: "repo / CI / artifact",
        metric: "repro",
        detail:
          "Repo kecil, commit reversible, CI lint/test, dan artifact disimpan terpisah dari hasil.",
        artifact: "repo + CI + artifact",
      },
      {
        number: "04",
        label: "Review",
        meta: "audit / test / batas",
        metric: "gate",
        detail:
          "Audit sebelum prod: test, lint, data leakage, dan batas model. Kalau ragu, jangan ship.",
        artifact: "gate sebelum ship",
      },
      {
        number: "05",
        label: "Ship",
        meta: "public/private / docs",
        metric: "ship",
        detail:
          "Publikasi jelas, dokumentasi, dan catatan batas. Kalau tidak bisa direproduksi, anggap belum jadi.",
        artifact: "docs + status",
      },
    ],
  },
};

export function LayerBoard({ variant = "workflow" }: { variant?: BoardVariant }) {
  const config = variants[variant];
  const [stage, setStage] = useState(0);
  const active = config.stages[stage];

  return (
    <div className="layer-board">
      <div className="board-head">
        <span>{config.head}</span>
        <strong>Klik untuk inspect</strong>
      </div>
      <div className="stages" role="group" aria-label={config.aria}>
        {config.stages.map((item, index) => (
          <button
            key={item.number}
            type="button"
            className={index === stage ? "stage is-active" : "stage"}
            aria-pressed={index === stage}
            onClick={() => setStage(index)}
          >
            <span className="num">{item.number}</span>
            <span>
              <span className="label">{item.label}</span>
              <span className="meta">{item.meta}</span>
            </span>
            <span className="metric">{item.metric}</span>
          </button>
        ))}
      </div>
      <div className="stage-detail" aria-live="polite">
        <span className="label">
          {active.number} / {active.label}
        </span>
        <p>{active.detail}</p>
        <span className="metric">{active.artifact}</span>
      </div>
      <svg
        className="drawing"
        viewBox="0 0 520 150"
        role="img"
        aria-label={config.aria}
      >
        <line className="dash" x1="20" y1="75" x2="120" y2="75"></line>
        <line className="dash" x1="150" y1="75" x2="250" y2="75"></line>
        <line className="dash" x1="280" y1="75" x2="380" y2="75"></line>
        <line className="dash" x1="410" y1="75" x2="500" y2="75"></line>
        <circle className="solid" cx="20" cy="75" r="12"></circle>
        <circle className="solid" cx="150" cy="75" r="12"></circle>
        <circle className="solid" cx="280" cy="75" r="12"></circle>
        <circle className="solid" cx="410" cy="75" r="12"></circle>
        <circle cx="500" cy="75" r="12"></circle>
        {config.labels.map((label, index) => (
          <text
            key={label}
            x={[20, 150, 280, 410, 500][index]}
            y="112"
            textAnchor="middle"
          >
            {label}
          </text>
        ))}
      </svg>
    </div>
  );
}