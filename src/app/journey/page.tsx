import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { decisionLog, timeline } from "@/content/timeline";
import { projects } from "@/content/projects";
import { derived } from "@/content/derived";

export const metadata = {
  title: "Jejak / 2020–2026",
  description:
    "Jejak Arya 2020–2026: vokasional HTML/CSS, bot Telegram, web modern, Roblox/Godot/Go, bot, portfolio, LLM/agent, dan Jekoor.",
  alternates: { canonical: "/journey" },
};

export default function JourneyPage() {
  return (
    <>
      <section className="page-hero page-hero-journey">
        <div className="page-hero-copy">
          <p className="kicker">Jejak / 2020–2026</p>
          <h1>
            Rute, bukan <em>highlight reel.</em>
          </h1>
          <p className="hero-lede">
            Sepanjang 2020–2026, {derived.projects} project, dan beberapa keputusan berhenti. Yang terlihat
            adalah apa yang dijalani, apa yang gagal, dan apa yang diputuskan.
          </p>
          <div className="hero-actions">
            <Link className="button" href="/work">
              Lihat ledger 12
            </Link>
            <Link className="button button-ghost" href="/notes">
              Buka 9 field note
            </Link>
          </div>
        </div>
        <aside className="page-aside" aria-label="Ringkasan jejak">
          <div className="aside-row">
            <span>Bab</span>
            <strong>5</strong>
          </div>
          <div className="aside-row">
            <span>Project</span>
            <strong>11</strong>
          </div>
          <div className="aside-row">
            <span>Catatan berhenti</span>
            <strong>9</strong>
          </div>
          <div className="aside-row">
            <span>Langkah pertama</span>
            <strong>2020</strong>
          </div>
          <div className="aside-row">
            <span>Terakhir</span>
            <strong>2026</strong>
          </div>
          <p className="aside-note">
            Tidak ada project yang hilang karena “belum menonjol”. Yang berhenti
            tetap punya baris, status, dan alasan.
          </p>
        </aside>
      </section>

      <nav className="year-index" aria-label="Ringkasan tahun">
        {timeline.map((entry) => (
          <a key={entry.year} href={`#year-${entry.year}`}>
            <span>{entry.year}</span>
            <small>{entry.title}</small>
          </a>
        ))}
      </nav>

      <section className="section journey-section" aria-labelledby="journey-title">
        <SectionHeading
          index="01"
          id="journey-title"
          eyebrow="Timeline / 2020–2026"
          title="Lima bab, satu record."
          note="Setiap tahun memuat project terkait dan catatan stuck/lessons. Klik judul project untuk buka halaman detailnya."
        />

        <div className="journey-entries">
          {timeline.map((entry) => (
            <article className="journey-entry" id={`year-${entry.year}`} key={entry.year}>
              <div className="journey-year">
                <span>{entry.year}</span>
                <small>{entry.tags.slice(0, 2).join(" / ")}</small>
              </div>
              <div className="journey-content">
                <p className="eyebrow">{entry.tags.join(" / ")}</p>
                <h2>{entry.title}</h2>
                {entry.paragraphs.map((paragraph, index) => (
                  <p key={`${entry.year}-${index}`}>{paragraph}</p>
                ))}

                <div className="journey-project-links">
                  {entry.projectSlugs.map((slug) => {
                    const project = projects.find((item) => item.slug === slug);
                    return project ? (
                      <Link key={slug} href={`/work/${slug}`}>
                        {project.title}
                        <span>{project.statusLabel}</span>
                      </Link>
                    ) : null;
                  })}
                </div>

                {entry.fieldNote ? (
                  <details className="journey-note" open={entry.fieldNote.open}>
                    <summary>{entry.fieldNote.label}</summary>
                    <p>
                      <strong>Masalah:</strong> {entry.fieldNote.problem}
                    </p>
                    <p>
                      <strong>Keputusan:</strong> {entry.fieldNote.decision}
                    </p>
                  </details>
                ) : null}
              </div>
            </article>
          ))}
        </div>

        <div className="journey-decision">
          <div>
            <p className="eyebrow">Decision log</p>
            <h3>Batas yang saya pegang.</h3>
          </div>
          <ul>
            {decisionLog.map((item, index) => (
              <li key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="journey-privacy">
          <p className="eyebrow">Publik / Jekoor</p>
          <p>
            Repo jekoor-pipeline GitHub publik + tokenizer publik; Jekoor logic model publik,
            full 2B training not run; Klaster eksperimen: jekoor-pipeline, jekoor-corpus, jekoor-tokens, dan jekoor-50m saling terhubung sebagai bahan uji coba pipeline dan racikan Kaggle. Tidak berhubungan dengan Jekoor 80M. Publik, in progress, bukan rilis final.
            Audit, benchmark, dan incident internal tetap tidak dipublikasikan.
          </p>
        </div>
      </section>
    </>
  );
}
