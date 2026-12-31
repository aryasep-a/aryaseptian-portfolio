import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { fieldNotes, noteCounts } from "@/content/notes";
import { projects } from "@/content/projects";
import { derived } from "@/content/derived";

export const metadata = {
  title: `Catatan / ${derived.notes} field notes`,
  description:
    `${derived.notes} field notes Arya: stuck 2020, Godot/Go, skala model, OOM Kawi-200M, audit 5,2/10, kuota compute, dan catatan jekoor-pipeline: repo GitHub publik; Klaster eksperimen: jekoor-pipeline, jekoor-corpus, jekoor-tokens, dan jekoor-50m saling terhubung sebagai bahan uji coba pipeline dan racikan Kaggle. Tidak berhubungan dengan Jekoor 80M. Publik, in progress, bukan rilis final.`,
  alternates: { canonical: "/notes" },
};

export default function NotesPage() {
  const publicNotes = fieldNotes.filter((note) => note.visibility === "Publik");
  const privateNotes = fieldNotes.filter((note) => note.visibility !== "Publik");

  return (
    <>
      <section className="page-hero page-hero-notes">
        <div className="page-hero-copy">
          <p className="kicker">Field notes / {derived.notes}</p>
          <h1>
            Yang gagal, <em>tertulis.</em>
          </h1>
          <p className="hero-lede">
            Catatan masalah, akar, dan keputusan — bukan ringkasan yang sudah
            dirapikan jadi cerita sukses. 01–08 publik, 09 privat/ringkas.
          </p>
          <div className="hero-actions">
            <Link className="button" href="/work">
              Lihat ledger
            </Link>
            <Link className="button button-ghost" href="/journey">
              Buka jejak
            </Link>
          </div>
        </div>
        <aside className="page-aside" aria-label="Ringkasan catatan">
          <div className="aside-row">
            <span>Total</span>
            <strong>{derived.notes}</strong>
          </div>
          <div className="aside-row">
            <span>Publik</span>
            <strong>{noteCounts.public}</strong>
          </div>
          <div className="aside-row">
            <span>Privat / ringkas</span>
            <strong>{noteCounts.private}</strong>
          </div>
          <div className="aside-row">
            <span>Tahun</span>
            <strong>2020 / 2025 / 2026</strong>
          </div>
          <p className="aside-note">
            Catatan 07–08 Jekoor publik; 09 korpus privat. Detail
            audit/benchmark/internal tetap tidak dipublikasikan.
          </p>
        </aside>
      </section>

      <section className="section notes-section" aria-labelledby="notes-list-title">
        <SectionHeading
          index="01"
          id="notes-list-title"
          eyebrow="Field notes / semua"
          title={`${derived.notes} catatan, 3 akar masalah.`}
          note="Akar masalah yang berulang: gap compute, batas publikasi, dan disiplin audit."
        />

        <div className="note-index">
          <p className="eyebrow">Publik / detail</p>
          <div className="note-grid">
            {publicNotes.map((note) => (
              <NoteCard note={note} key={note.slug} />
            ))}
          </div>
        </div>

        <div className="note-index">
          <p className="eyebrow">Privat / ringkas</p>
          <div className="note-grid">
            {privateNotes.map((note) => (
              <NoteCard note={note} key={note.slug} />
            ))}
          </div>
        </div>
      </section>

      <section className="section notes-privacy" aria-labelledby="notes-privacy-title">
        <SectionHeading
          index="02"
          id="notes-privacy-title"
          eyebrow="Privasi / batas publikasi"
          title="jekoor-pipeline: GitHub repo publik; full 2B training not run."
          note="Catatan 07–08 pipeline/strategi publik; 09 korpus privat; audit/benchmark/incident internal tetap privat. Jekoor logic model publik; full 2B training not run."
        />
        <div className="privacy-strip">
          <div>
            <p className="eyebrow">Publik / batas</p>
            <h3>Catatan jekoor-pipeline: GitHub repo publik; full 2B training not run.</h3>
            <p>
              Repo jekoor-pipeline GitHub publik + tokenizer publik; Jekoor logic model publik,
              full 2B training not run; Klaster eksperimen: jekoor-pipeline, jekoor-corpus, jekoor-tokens, dan jekoor-50m saling terhubung sebagai bahan uji coba pipeline dan racikan Kaggle. Tidak berhubungan dengan Jekoor 80M. Publik, in progress, bukan rilis final. Untuk detail corpus, benchmark, dan incident, hubungi
              lewat kontak jika relevan.
            </p>
          </div>
          <Link className="text-link" href="/contact">
            Hubungi / pertanyaan →
          </Link>
        </div>
      </section>
    </>
  );
}

function NoteCard({ note }: { note: (typeof fieldNotes)[number] }) {
  return (
    <article className="note-card" data-visibility={note.visibility}>
      <div className="card-topline">
        <span className="card-index">{note.index}</span>
        <span className="status-pill">{note.visibility}</span>
      </div>
      <h3>{note.title}</h3>
      <p className="card-scope">
        {note.year} · {note.tags.join(" / ")}
      </p>
      <dl className="note-list">
        <div>
          <dt>Masalah</dt>
          <dd>{note.problem}</dd>
        </div>
        <div>
          <dt>Akar</dt>
          <dd>{note.root}</dd>
        </div>
        <div>
          <dt>Keputusan</dt>
          <dd>{note.decision}</dd>
        </div>
      </dl>
      <div className="note-projects">
        {note.projectSlugs?.map((slug) => {
          const project = projects.find((item) => item.slug === slug);
          return project ? (
            <Link key={slug} href={`/work/${slug}`}>
              {project.title}
            </Link>
          ) : null;
        })}
      </div>
    </article>
  );
}
