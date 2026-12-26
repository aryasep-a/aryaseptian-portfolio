import Link from "next/link";
import { LayerBoard } from "@/components/layer-board";
import { ProjectLedger } from "@/components/project-ledger";
import { SectionHeading } from "@/components/section-heading";
import { computeItems } from "@/content/uses";
import { agentPrinciples } from "@/content/system";
import { fieldNotes } from "@/content/notes";
import { orgs } from "@/content/site";
import { spotlightProjects, projects } from "@/content/projects";
import { timeline } from "@/content/timeline";

export const metadata = {
  title: "Build from zero · Arya",
  description:
    "Arya membangun model bahasa kecil dari nol: korpus, tokenizer, pretraining, SFT, agent skills, dan dokumentasi keputusan. 11 proyek, 5 tahun, 4 spotlight.",
  alternates: { canonical: "/" },
};

export default function Home() {
  const latest = timeline[timeline.length - 1];

  return (
    <>
      <section className="hero">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="kicker">LLM builder / AI-ML engineer · Indonesia</p>
            <h1>
              Build <em>from zero.</em>
            </h1>
            <p className="hero-lede">
              Saya membangun model bahasa kecil dari nol, menulis korpus, tokenizer,
              pretraining, dan SFT — lalu menuliskan angka, batas, dan keputusan.
              Fokus: AI engineering dengan budget nol, evidence, dan sistem kerja
              yang reusable.
            </p>
            <div className="hero-actions">
              <Link className="button" href="/work">
                Lihat 11 karya
              </Link>
              <Link className="button button-ghost" href="/journey">
                Jejak 2020–2026
              </Link>
            </div>
            <dl className="hero-stats">
              <div>
                <dt>Proyek</dt>
                <dd>11</dd>
              </div>
              <div>
                <dt>Tahun</dt>
                <dd>5</dd>
              </div>
              <div>
                <dt>Spotlight</dt>
                <dd>4</dd>
              </div>
              <div>
                <dt>Field notes</dt>
                <dd>9</dd>
              </div>
            </dl>
          </div>

          <div className="hero-visual">
            <div className="sheet-head">
              <span>01 / build sheet</span>
              <span>5 stages / 1 loop</span>
            </div>
            <LayerBoard />
            <div className="hero-card">
              <div className="hero-card-topline">
                <span>Record</span>
                <span>11 / 11</span>
              </div>
              <p>
                Spotlight 4 + ledger penuh. Yang berhenti juga ikut masuk, dengan
                status dan alasannya.
              </p>
              <div className="hero-card-meta">
                <span>2020</span>
                <span>2026</span>
                <span>Privat / publik</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="spotlight-title">
        <SectionHeading
          index="01"
          eyebrow="Spotlight 4 / hasil yang paling terbaca"
          title="Empat halaman yang paling banyak ditanyakan."
          note="Satu untuk model, satu untuk keputusan stop, satu untuk sistem kerja, dan satu yang privat. Sisanya ada di ledger penuh."
        />
        <div className="spotlight-grid">
          {spotlightProjects.map((project) => (
            <article className="spotlight-card" key={project.slug}>
              <Link href={`/work/${project.slug}`}>
                <div className="card-topline">
                  <span className="card-index">{project.index}</span>
                  <span className="status-pill">{project.statusLabel}</span>
                </div>
                <h3>{project.title}</h3>
                <p className="card-scope">{project.scope}</p>
                <p className="card-summary">{project.summary}</p>
                <div className="card-metrics">
                  {project.metrics.slice(0, 3).map((metric) => (
                    <div key={metric.label}>
                      <span>{metric.label}</span>
                      <strong>{metric.value}</strong>
                    </div>
                  ))}
                </div>
                <div className="card-tags">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <span className="card-link">Buka sheet →</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section ledger-section" aria-labelledby="ledger-title">
        <SectionHeading
          index="02"
          eyebrow="Full ledger / semua yang pernah dijalankan"
          title="Spotlight 4, record 11."
          note="Semua project, termasuk lama, berhenti, produk, dan privat. Filter per tahun/spotlight. Tidak ada link mati untuk repo yang dihapus."
        />
        <ProjectLedger projects={projects} />
      </section>

      <section className="section journey-preview" aria-labelledby="journey-title">
        <SectionHeading
          index="03"
          eyebrow="Journey / 2020–2026"
          title="Rute, bukan highlight reel."
          note="Tahun per tahun: apa yang dijalani, apa yang berhenti, dan apa yang diputuskan."
        />
        <div className="route-preview">
          {timeline.map((entry) => (
            <article className="route-stop" key={entry.year}>
              <div className="route-year">
                <span>{entry.year}</span>
              </div>
              <div className="route-body">
                <div>
                  <p className="eyebrow">{entry.tags.join(" / ")}</p>
                  <h3>{entry.title}</h3>
                </div>
                <p>{entry.paragraphs[0]}</p>
                <div className="route-project-links">
                  {entry.projectSlugs.map((slug) => {
                    const project = projects.find((item) => item.slug === slug);
                    return project ? (
                      <Link key={slug} href={`/work/${slug}`}>
                        {project.title}
                      </Link>
                    ) : null;
                  })}
                </div>
                {entry.fieldNote ? (
                  <details className="route-note">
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
        <div className="journey-footer">
          <Link className="text-link" href="/journey">
            Buka lengkap jejak →
          </Link>
          <p className="muted">
            Keputusan: {latest.fieldNote?.decision ?? "Lihat halaman jejak."}
          </p>
        </div>
      </section>

      <section className="section notes-preview" aria-labelledby="notes-title">
        <SectionHeading
          index="04"
          eyebrow="Field notes / stuck & lessons"
          title="Catatan yang tidak dihilangkan."
          note="Tiga catatan terbaru; sembilan catatan penuh ada di /notes."
        />
        <div className="note-grid">
          {fieldNotes.slice(0, 3).map((note) => (
            <article className="note-card" key={note.slug}>
              <div className="card-topline">
                <span className="card-index">{note.index}</span>
                <span className="status-pill">{note.visibility}</span>
              </div>
              <h3>
                <Link href="/notes">{note.title}</Link>
              </h3>
              <p className="card-scope">
                {note.year} · {note.tags.join(" / ")}
              </p>
              <p>
                <strong>Masalah:</strong> {note.problem}
              </p>
              <p>
                <strong>Keputusan:</strong> {note.decision}
              </p>
            </article>
          ))}
        </div>
        <div className="journey-footer">
          <Link className="text-link" href="/notes">
            Buka 9 catatan →
          </Link>
        </div>
      </section>

      <section className="section manual-lab" aria-labelledby="manual-title">
        <SectionHeading
          index="05"
          eyebrow="Manual & lab / bagaimana saya kerja"
          title="Sistem kerja dan compute, tanpa cerita yang terlalu besar."
          note="Prinsip agent, loop keputusan, dan batas autopilot — plus compute yang dipakai untuk training/benchmark vs CI."
        />
        <div className="manual-lab-grid">
          <article className="manual-panel">
            <p className="eyebrow">Manual / agent</p>
            <h3>Prinsip yang dipakai, bukan daftar slogan.</h3>
            <ul>
              {agentPrinciples.slice(0, 3).map((principle) => (
                <li key={principle.id}>
                  <span>{principle.id}</span>
                  <strong>{principle.title}</strong>
                  <p>{principle.practice}</p>
                </li>
              ))}
            </ul>
            <Link className="text-link" href="/manual">
              Buka manual lengkap →
            </Link>
          </article>

          <article className="lab-panel">
            <p className="eyebrow">Lab / compute</p>
            <h3>Kuota dipakai sesuai jalur.</h3>
            <ul>
              {computeItems.slice(0, 3).map((item) => (
                <li key={item.name}>
                  <strong>{item.name}</strong>
                  <span>{item.quota}</span>
                  <p>{item.use}</p>
                </li>
              ))}
            </ul>
            <Link className="text-link" href="/lab">
              Buka lab / benchmark →
            </Link>
          </article>
        </div>

        <div className="manual-lab-foot">
          <div>
            <p className="eyebrow">Org / publik</p>
            <p>
              {orgs.map((org) => org.label).join(" · ")} — lihat profil publik di
              Hugging Face.
            </p>
          </div>
          <Link className="button button-ghost" href="/contact">
            Bicara / kirim email
          </Link>
        </div>
      </section>
    </>
  );
}