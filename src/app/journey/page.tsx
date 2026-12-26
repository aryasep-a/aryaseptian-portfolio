import type { Metadata } from "next";
import Link from "next/link";
import { phases, stuckItems, withheldStuck } from "@/content/timeline";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Jejak",
  description:
    "Perjalanan 2026 Arya: dari laskar kecil dan kurikulum harian ke Kawi-100M, audit Kawi-200M, agent-playbook, dan keputusan berhenti.",
};

export default function JourneyPage() {
  return (
    <section className="section section--page">
      <div className="wrap">
        <div className="page-head">
          <p className="eyebrow">Jejak / 2026</p>
          <h1>Dari laskar kecil<br />sampai keputusan berhenti.</h1>
          <p className="page-lede">
            Ini bukan kronologi yang menyenangkan. Ini ledger: fondasi, pembuktian,
            stuck, dan keputusan. Yang penting bukan semua jalan lancar, tapi
            setiap simpul punya alasan.
          </p>
        </div>

        <div className="timeline">
          {phases.map((phase) => (
            <article className="phase" key={phase.title}>
              <div className="phase-marker">
                <span className={`tone-dot tone-dot--${phase.tone}`} aria-hidden="true" />
              </div>
              <div className="phase-body">
                <div className="phase-topline">
                  <span className="phase-period">{phase.period}</span>
                  <div className="phase-tags">
                    {phase.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
                <h2>{phase.title}</h2>
                <p>{phase.text}</p>
              </div>
            </article>
          ))}
        </div>

        <section className="stuck-section" id="stuck">
          <SectionHeading
            index="02"
            label="Stuck & decisions"
            title="Yang tersangkut, dan apa yang saya ubah."
            intro="Enam catatan publik. Catatan teknis Jekoor sengaja tidak dipublikasikan; keputusan privatnya tetap dipegang sampai final production."
          />

          <div className="stuck-list">
            {stuckItems.map((item) => (
              <details className="stuck-item" key={item.area}>
                <summary>
                  <span className="stuck-area">{item.area}</span>
                  <span className="stuck-tags">
                    {item.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </span>
                  <span className="stuck-toggle" aria-hidden="true">
                    +
                  </span>
                </summary>
                <div className="stuck-grid">
                  <div>
                    <span>Masalah</span>
                    <p>{item.problem}</p>
                  </div>
                  <div>
                    <span>Akar masalah</span>
                    <p>{item.cause}</p>
                  </div>
                  <div>
                    <span>Keputusan / solusi</span>
                    <p>{item.decision}</p>
                  </div>
                </div>
              </details>
            ))}
          </div>

          <div className="work-note">
            <p>
              <strong>{withheldStuck.title}:</strong> {withheldStuck.text}
            </p>
          </div>

          <div className="decision-log">
            <div>
              <span className="eyebrow">Decision log</span>
              <ul>
                <li>Pivot 0.5B–1.5B+ → tangga 50M/100M/200M.</li>
                <li>Archive & drop Kawi-200M setelah audit 5,2/10.</li>
                <li>Jekoor: library/tools matang + repretrain, bukan menulis semuanya.</li>
                <li>CPU test/lint ke GitHub Actions; Kaggle untuk training/benchmark.</li>
                <li>Tokenisasi ditahan sampai fix kritis (privat).</li>
              </ul>
            </div>
            <div className="decision-links">
              <Link href="/work/kawi-200m">Kawi-200M case study →</Link>
              <Link href="/work/agent-playbook">agent-playbook →</Link>
              <Link href="/system">Sistem kerja →</Link>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}