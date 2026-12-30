import Link from "next/link";
import { ProjectLedger } from "@/components/project-ledger";
import { SectionHeading } from "@/components/section-heading";
import { fieldNotes } from "@/content/notes";
import { projects, spotlightProjects } from "@/content/projects";
import { derived } from "@/content/derived";

export const metadata = {
  title: `Karya / ${derived.projects} project`,
  description:
    `Ledger lengkap ${derived.projects} project Arya: spotlight ${derived.spotlight}, lama/berhenti, produk, dan privat. Filter per tahun dan status.`,
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <section className="page-hero page-hero-work">
        <div className="page-hero-copy">
          <p className="kicker">Karya / ledger {derived.projects}</p>
          <h1>
            Semua yang pernah <em>dijalankan.</em>
          </h1>
          <p className="hero-lede">
            Spotlight {derived.spotlight} dilihat penuh; sisanya tetap masuk. Project lama, yang
            berhenti, produk, dan privat tidak dibuang dari record.
          </p>
          <div className="hero-actions">
            <Link className="button" href="/journey">
              Lihat jejak 2020–2026
            </Link>
            <Link className="button button-ghost" href="/contact">
              Tanya / kirim email
            </Link>
          </div>
        </div>
        <aside className="page-aside" aria-label="Ringkasan karya">
          <div className="aside-row">
            <span>Spotlight</span>
            <strong>{derived.spotlight}</strong>
          </div>
          <div className="aside-row">
            <span>Total project</span>
            <strong>{derived.projects}</strong>
          </div>
          <div className="aside-row">
            <span>Tahun</span>
            <strong>2020–2026</strong>
          </div>
          <div className="aside-row">
            <span>Catatan</span>
            <strong>9</strong>
          </div>
          <p className="aside-note">
            Public / private / no-public-repo ditampilkan sebagai status. Repo
            yang dihapus tidak punya link mati.
          </p>
        </aside>
      </section>

      <section className="section ledger-section" aria-labelledby="ledger-title">
        <SectionHeading
          index="01"
          id="ledger-title"
          eyebrow="Full ledger / filter per tahun"
          title={`${derived.projects} baris, ${derived.projects} keputusan.`}
          note={`Spotlight ditandai; filter spotlight memunculkan ${derived.spotlight}. Untuk project privat/produk, detail internal tidak dipublikasikan.`}
        />
        <ProjectLedger projects={projects} />
      </section>

      <section className="section work-notes" aria-labelledby="work-notes-title">
        <SectionHeading
          index="02"
          id="work-notes-title"
          eyebrow="Catatan terkait"
          title="Yang perlu dibaca sebelum menyimpulkan."
          note="Tiga catatan dari ledger: skala awal, OOM Kawi-200M, dan audit 5.2/10. Semua catatan ada di /notes."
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
            Buka semua catatan →
          </Link>
          <p className="muted">
            {spotlightProjects.length} spotlight / {projects.length} total /{" "}
            {fieldNotes.length} field note
          </p>
        </div>
      </section>
    </>
  );
}
