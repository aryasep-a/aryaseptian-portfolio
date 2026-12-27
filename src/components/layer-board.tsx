"use client";

import { useState } from "react";

const stages = [
  {
    number: "01",
    label: "Data",
    meta: "korpus / kurasi / dedup",
    metric: "11.73B",
    detail:
      "Kawi-100M memakai 11.73B token; 5.24B untuk pretraining. Kurasi, dedup, dan decontam dilakukan sebelum training.",
    artifact: "11.73B corpus / 5.24B trained",
  },
  {
    number: "02",
    label: "Tokenizer",
    meta: "BPE / artifact / round-trip",
    metric: "24.576",
    detail:
      "Vocabulary 24.576, unk 0.0, round-trip 1.0, dan 8 special tokens. Artifact tokenizer disimpan terpisah dari bobot model.",
    artifact: "24.576 / unk 0.0",
  },
  {
    number: "03",
    label: "Pretrain",
    meta: "from scratch / DDP / FP16",
    metric: "10k steps",
    detail:
      "10.000 steps from scratch dengan DDP/FP16; val loss 2.3052 dan base v0.5.0 terbit.",
    artifact: "10k steps / val 2.3052",
  },
  {
    number: "04",
    label: "SFT",
    meta: "pairs / iterasi / export",
    metric: "28.598",
    detail:
      "28.598 pairs / empat iterasi. Instruct bpb turun dari 0.8909 ke 0.8564 pada 2M held-out tokens.",
    artifact: "28.598 pairs / 2M held-out",
  },
  {
    number: "05",
    label: "Eval",
    meta: "metrics / batas / putusan",
    metric: "2.3052",
    detail:
      "Base code / MC evals 0.0 / 0.39% / 26.2%. Batas dan keputusan berhenti ditulis, bukan disembunyikan.",
    artifact: "0.0 / 0.39% / 26.2%",
  },
];

export function LayerBoard() {
  const [stage, setStage] = useState(0);
  const active = stages[stage];

  return (
    <div className="layer-board">
      <div className="board-head">
        <span>Layer board / 05 stages</span>
        <strong>Klik untuk inspect</strong>
      </div>
      <div className="stages" role="group" aria-label="Pipeline Kawi-100M">
        {stages.map((item, index) => (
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
      <svg className="drawing" viewBox="0 0 520 150" role="img" aria-label="Diagram alur data ke evaluasi">
        <line className="dash" x1="20" y1="75" x2="120" y2="75"></line>
        <line className="dash" x1="150" y1="75" x2="250" y2="75"></line>
        <line className="dash" x1="280" y1="75" x2="380" y2="75"></line>
        <line className="dash" x1="410" y1="75" x2="500" y2="75"></line>
        <circle className="solid" cx="20" cy="75" r="12"></circle>
        <circle className="solid" cx="150" cy="75" r="12"></circle>
        <circle className="solid" cx="280" cy="75" r="12"></circle>
        <circle className="solid" cx="410" cy="75" r="12"></circle>
        <circle cx="500" cy="75" r="12"></circle>
        <text x="20" y="112" text-anchor="middle">DATA</text>
        <text x="150" y="112" text-anchor="middle">BPE</text>
        <text x="280" y="112" text-anchor="middle">TRAIN</text>
        <text x="410" y="112" text-anchor="middle">SFT</text>
        <text x="500" y="112" text-anchor="middle">EVAL</text>
      </svg>
    </div>
  );
}