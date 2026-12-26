import type { Metadata } from "next";
import Link from "next/link";
import { benchmarks, computeItems, platforms, tooling } from "@/content/uses";
import { StatusStamp } from "@/components/status-stamp";
import { SectionHeading } from "@/components/section-heading";

const confidenceLabel = {
  verified: "VERIFIED",
  estimated: "ESTIMATED",
  private: "PRIVATE",
  archived: "ARCHIVED",
} as const;

export const metadata: Metadata = {
  title: "Setup",
  description:
    "Compute, platform, dan benchmark zero-budget: Kaggle T4×2, TPU v5e-8, CPU, GitHub Actions, Hugging Face, Vercel, Termux, dan Hermes.",
};

export default function UsesPage() {
  return (
    <section className="section section--page">
      <div className="wrap">
        <div className="page-head">
          <p className="eyebrow">Setup / zero-budget</p>
          <h1>Kuota gratis, dipakai sengaja.</h1>
          <p className="page-lede">
            GPU/TPU untuk training dan benchmark; CPU untuk data dan CI. Tujuannya
            memastikan kuota tidak terbuang untuk kerja yang bisa dijalankan di
            lain tempat. Data per 27 Des 2026; batas free tier bisa berubah.
          </p>
        </div>

        <div className="compute-grid">
          {computeItems.map((item, index) => (
            <article className="compute-card" key={item.name}>
              <div className="compute-top">
                <span className="compute-index">0{index + 1}</span>
                <StatusStamp status={index === 1 ? "active" : index === 2 ? "active" : "active"} label={item.quota.split("·")[0]} />
              </div>
              <h3>{item.name}</h3>
              <p className="compute-specs">{item.specs}</p>
              <p>{item.use}</p>
              <p className="compute-note">{item.note}</p>
              <p className="compute-quota">{item.quota}</p>
            </article>
          ))}
        </div>

        <div className="uses-grid">
          <section className="case-section">
            <div className="wrap">
              <SectionHeading
                index="02"
                label="Platform"
                title="Di mana hidupnya."
              />
              <div className="platform-list">
                {platforms.map((platform) => (
                  <div className="platform-row" key={platform.name}>
                    <strong>{platform.name}</strong>
                    <span>{platform.use}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="case-section">
            <div className="wrap">
              <SectionHeading
                index="03"
                label="Benchmark"
                title="Angka dan labelnya."
              />
              <div className="benchmark-list">
                {benchmarks.map((benchmark) => (
                  <div className="benchmark-row" key={benchmark.label}>
                    <div>
                      <strong>{benchmark.label}</strong>
                      <span>{benchmark.note}</span>
                    </div>
                    <div>
                      <em>{benchmark.value}</em>
                      <span className={`metric-confidence metric-confidence--${benchmark.confidence}`}>
                        {confidenceLabel[benchmark.confidence]}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <p className="case-note">
                Detail Kawi-200M ada di{" "}
                <Link href="/work/kawi-200m">case study-nya</Link>. Jekoor tetap
                privat; kecepatannya tidak dipublikasikan.
              </p>
            </div>
          </section>
        </div>

        <section className="case-section">
          <div className="wrap">
            <SectionHeading
              index="04"
              label="Tooling"
              title="Yang memang saya pakai."
            />
            <div className="tooling-list">
              {tooling.map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>
            <div className="work-note">
              <p>
                Batas kuota gratis berubah. Angka di sini adalah praktik per
                27 Des 2026, bukan jaminan ketersediaan selamanya.
              </p>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}