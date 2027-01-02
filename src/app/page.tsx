import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LayerBoard } from "@/components/layer-board";
import { ScrambleText } from "@/components/motion/ScrambleText";
import { NumberTicker } from "@/components/motion/NumberTicker";
import { ProjectLedger } from "@/components/project-ledger";
import { SectionHeading } from "@/components/section-heading";
import { RevealArticle, Stagger } from "@/components/motion-reveal";
import { HeroParallax } from "@/components/hero-parallax";
import { computeItems } from "@/content/uses";
import { agentPrinciples } from "@/content/system";
import { fieldNotes } from "@/content/notes";
import { orgs } from "@/content/site";
import { spotlightProjects, projects, type ProjectMeta } from "@/content/projects";
import { FromZero } from "@/components/from-zero";
import { SeedLazy } from "@/components/seed-lazy";
import { SandflowSection } from "@/components/sandflow-section";
import { timeline } from "@/content/timeline";
import { publicArtifacts } from "@/content/public-artifacts";
import { derived } from "@/content/derived";

export const metadata = {
  title: "Arya Septian Anggara — Build from zero",
  description:
    "Arya Septian Anggara — AI/ML engineer & developer dari Indonesia. Membangun LLM kecil dari nol: korpus, tokenizer, pretraining, SFT, dan evaluasi. Proyek: Kawi-100M, Jekoor 80M.",
  alternates: { canonical: "/" },
};

function statusDotClass(status: ProjectMeta["status"]): string {
  switch (status) {
    case "active":
      return "dot--active";
    case "freeze":
      return "dot--freeze";
    case "archived":
      return "dot--archived";
    default:
      return "dot--private";
  }
}

export default function Home() {
  const latest = timeline[timeline.length - 1];

  return (
    <>
      <section className="hero">
        <div className="hero-3d-bg" aria-hidden="true">
          <SeedLazy />
        </div>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="kicker">AI/ML engineer / LLM from scratch / 2020–2026</p>
            <h1>
              BUILD<br />
              FROM <em>ZERO.</em>
            </h1>
            <p className="hero-lede">
              Korpus, tokenizer, pretraining, SFT, evaluasi, dan rilis — tanpa
              pretrained weight, distilasi, atau API pihak ketiga di Kawi. Setiap
              angka punya label; setiap batas punya alasan.
            </p>
            <p className="hero-lede">
              Arya Septian Anggara — AI/ML engineer & developer dari Indonesia.
              Membangun LLM kecil dari nol: korpus, tokenizer, pretraining, SFT,
              dan evaluasi. Proyek: Kawi-100M, Jekoor 80M.
            </p>
            <div className="hero-actions">
              <Link className="button" href="/work">
                Lihat sistem
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
              <Link className="button button-ghost" href="/journey">
                Baca log
              </Link>
            </div>
            <div className="folio-strip" aria-label="Status proyek">
              <div>
                <span>
                  <ScrambleText text="01 / System" />
                </span>
                <strong>Kawi-100M</strong>
                <span className="status-line">
                  <span className="dot dot--freeze" aria-hidden="true"></span>
                  Freeze
                </span>
              </div>
              <div>
                <span>
                  <ScrambleText text="02 / Archive" />
                </span>
                <strong>Kawi-200M</strong>
                <span className="status-line">
                  <span className="dot dot--archived" aria-hidden="true"></span>
                  Archived
                </span>
              </div>
              <div>
                <span>
                  <ScrambleText text="03 / System" />
                </span>
                <strong>Jekoor 80M</strong>
                <span className="status-line">
                  <span className="dot dot--active" aria-hidden="true"></span>
                  Active
                </span>
              </div>
              <div>
                <span>
                  <ScrambleText text="04 / Public" />
                </span>
                <strong>Portfolio website</strong>
                <span className="status-line">
                  <span className="dot dot--active" aria-hidden="true"></span>
                  Active
                </span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <HeroParallax>
              <LayerBoard variant="system" />
            </HeroParallax>
          </div>
        </div>

        <div className="hero-foot">
          <span>
            <strong>Build sheet / 001</strong> — 30 Des 2026
          </span>
          <span>2020 → 2026 / fondasi, bukti, putusan berhenti</span>
          <span>ID / EN metadata</span>
        </div>
      </section>

      <section className="section proof-strip" aria-label="Bukti cepat">
        <div>
          <span>Kawi-100M</span>
          <strong>5.24B</strong>
          <small>training tokens</small>
        </div>
        <div>
          <span>Jekoor 80M</span>
          <strong>1.100B / 2B</strong>
          <small>data terkumpul; training not run</small>
        </div>
        <div>
          <span>Agent Playbook</span>
          <strong>60</strong>
          <small>skills &amp; workflows</small>
        </div>
        <div>
          <span>Budget</span>
          <strong>0</strong>
          <small>free-tier / HP-only</small>
        </div>
      </section>

      <FromZero />

      <SandflowSection />

      <section className="section" aria-labelledby="spotlight-title">
        <SectionHeading
          index="01"
          id="spotlight-title"
          eyebrow="Systems"
          title="Empat sistem, satu keputusan berhenti."
          note="Kawi-100M, Jekoor 80M, portfolio, dan agent-playbook. Sisanya ada di ledger penuh."
        />
        <Stagger className="spotlight-grid" stagger={0.06}>
          {spotlightProjects.map((project) => (
            <RevealArticle key={project.slug} className="spotlight-card">
              <Link href={`/work/${project.slug}`}>
                <div className="card-topline">
                  <span className="card-index">{project.index}</span>
                  <span className="status-pill">
                  <span className={`dot ${statusDotClass(project.status)}`} aria-hidden="true"></span>
                  {project.statusLabel}
                </span>
                </div>
                <h3>{project.title}</h3>
                <p className="card-scope">{project.scope}</p>
                <p className="card-summary">{project.summary}</p>
                <div className="card-metrics">
                  {project.metrics.slice(0, 3).map((metric) => (
                    <div key={metric.label}>
                      <span>{metric.label}</span>
                      <strong><NumberTicker value={metric.value} /></strong>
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
            </RevealArticle>
          ))}
        </Stagger>
        <div className="note">
          <strong>Provenance:</strong> Kawi-200M repo-nya dihapus; snapshot
          codingan v0.2.6 tersedia sebagai zip. Sheet-nya rekonsiliasi keputusan
          dan temuan, bukan klaim weights/bobot. Jekoor/Jekoor publik
          (80M smoke); jekoor-pipeline, repo 50M, dan aset pipeline HF
          dihapus. Full 2B training not run. Bukan rilis final.
          <code>arya-site</code> dan repo lama diarsipkan.
        </div>
      </section>

      <section className="section" aria-labelledby="public-artifacts-title">
        <SectionHeading
          index="02"
          id="public-artifacts-title"
          eyebrow="Public artifacts"
          title="Yang sudah ada publik."
          note="KawiLM org + repos Jekoor/Jekoor (dan arsip jekoor-pipeline); ini bukti publik, bukan klaim training lengkap."
        />
        <div className="artifact-grid">
          {publicArtifacts.map((artifact) => (
            <a className="artifact-row" href={artifact.href} key={artifact.href} target="_blank" rel="noreferrer">
              <div>
                <span className="artifact-kind">{artifact.kind}</span>
                <strong>{artifact.label}</strong>
                <span className="artifact-note">{artifact.note}</span>
              </div>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          ))}
        </div>
        <div className="note">
          <strong>Catatan:</strong> <code>Jekoor/Jekoor</code> (logic model) publik,
          full 2B training not run; fokus arsip pipeline + tokenizer.
          Semua entri di atas publik di Hugging Face/GitHub, bukan korpus internal.
        </div>
      </section>

      <section className="section ledger-section" aria-labelledby="ledger-title">
        <SectionHeading
          index="03"
          id="ledger-title"
          eyebrow="Full ledger / semua yang pernah dijalankan"
          title={`Spotlight ${derived.spotlight}, record ${derived.projects}.`}
          note="Semua project, termasuk lama, berhenti, produk, dan privat. Filter per tahun/spotlight. Tidak ada link mati untuk repo yang dihapus."
        />
        <ProjectLedger projects={projects} />
      </section>

      <section className="section journey-preview" aria-labelledby="journey-title">
        <SectionHeading
          index="04"
          id="journey-title"
          eyebrow="Journey / 2020–2026"
          title="Rute, bukan highlight reel."
          note="Tahun per tahun: apa yang dijalani, apa yang berhenti, dan apa yang diputuskan."
        />
        <Stagger className="route-preview" stagger={0.07}>
          {timeline.map((entry) => (
            <RevealArticle key={entry.year} className="route-stop">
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
            </RevealArticle>
          ))}
        </Stagger>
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
          index="05"
          id="notes-title"
          eyebrow="Field notes / stuck & lessons"
          title="Catatan yang tidak dihilangkan."
          note="Tiga catatan terbaru; sembilan catatan penuh ada di /notes."
        />
        <Stagger className="note-grid" stagger={0.06}>
          {fieldNotes.slice(0, 3).map((note) => (
            <RevealArticle key={note.slug} className="note-card">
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
            </RevealArticle>
          ))}
        </Stagger>
        <div className="journey-footer">
          <Link className="text-link" href="/notes">
            Buka {derived.notes} catatan →
          </Link>
        </div>
      </section>

      <section className="section manual-lab" aria-labelledby="manual-title">
        <SectionHeading
          index="06"
          id="manual-title"
          eyebrow="Manual & lab / bagaimana saya kerja"
          title="Sistem kerja dan compute, tanpa cerita yang terlalu besar."
          note="Prinsip agent, loop keputusan, dan batas autopilot — plus compute yang dipakai untuk training/benchmark vs CI."
        />
        <Stagger className="manual-lab-grid" stagger={0.08}>
          <RevealArticle className="manual-panel">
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
          </RevealArticle>

          <RevealArticle className="lab-panel">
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
          </RevealArticle>
        </Stagger>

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
