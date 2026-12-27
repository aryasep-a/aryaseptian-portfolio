import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SectionHeading } from "@/components/section-heading";
import { fieldNotes } from "@/content/notes";
import { jekoorActualMetadata, jekoorPublicPromotion, jekoorVersionRows } from "@/content/jekoor-versions";
import {
  getProject,
  projects,
  spotlightProjects,
  type ProjectMeta,
} from "@/content/projects";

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

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project tidak ditemukan" };

  return {
    title: `${project.title} — ${project.eyebrow}`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      type: "article",
      title: `${project.title} — Arya`,
      description: project.summary,
      url: `https://aryaseptian.my.id/work/${project.slug}`,
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const relatedNotes = fieldNotes.filter((note) =>
    note.projectSlugs?.includes(slug),
  );
  const relatedProjects = projects
    .filter((item) => item.slug !== slug)
    .filter((item) => item.featured || item.year === project.year)
    .slice(0, 3);
  const relatedSpotlight = spotlightProjects.filter(
    (item) => item.slug !== slug,
  ).slice(0, 2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Project",
    name: project.title,
    description: project.summary,
    url: `https://aryaseptian.my.id/work/${project.slug}`,
    dateModified: "2026-12-27",
    author: {
      "@type": "Person",
      name: "Arya Septian Anggara",
      url: "https://aryaseptian.my.id/",
    },
    keywords: project.tags,
  };

  return (
    <>
      <section className="project-hero">
        <div className="project-hero-top">
          <Link className="text-link" href="/work">
            ← Kembali ke ledger 11
          </Link>
          <span className="card-index">{project.index} / 11</span>
        </div>
        <div className="project-hero-grid">
          <div>
            <p className="eyebrow">{project.eyebrow}</p>
            <h1>
              {project.title}
              <em><span className={`dot ${statusDotClass(project.status)}`} aria-hidden="true"></span>{project.statusLabel}</em>
            </h1>
            <p className="hero-lede">
            {project.demoLink ? (
              <>
                {project.summary}{" "}
                <a
                  href={project.demoLink.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {project.demoLink.label}
                  <span aria-hidden="true"> ↗</span>
                </a>
              </>
            ) : (
              project.summary
            )}
          </p>
          </div>
          <aside className="project-aside" aria-label="Status project">
            <div className="aside-row">
              <span>Status</span>
              <strong><span className={`dot ${statusDotClass(project.status)}`} aria-hidden="true"></span>{project.statusLabel}</strong>
            </div>
            <div className="aside-row">
              <span>Visibility</span>
              <strong>{project.visibility}</strong>
            </div>
            <div className="aside-row">
              <span>Tahun</span>
              <strong>{project.year}</strong>
            </div>
            <div className="aside-row">
              <span>Scope</span>
              <strong>{project.scope}</strong>
            </div>
            <p className="aside-note">{project.verdict}</p>
          </aside>
        </div>
      </section>

      <section className="section project-detail" aria-labelledby="project-detail-title">
        <SectionHeading
          index="01"
          id="project-detail-title"
          eyebrow="Evidence / metric & batas"
          title="Angka, stack, dan apa yang tidak masuk."
          note="Setiap baris punya label kepastian. Project tanpa metrik publik ditandai sebagai experience/foundation, bukan produk."
        />
        <div className="detail-grid">
          <div className="metric-panel">
            <div className="panel-topline">
              <span>Metrik publik</span>
              <span>{project.metrics.length ? "Verified / estimated" : "Experience"}</span>
            </div>
            {project.metrics.length ? (
              <dl className="metric-list">
                {project.metrics.map((metric) => (
                  <div key={metric.label} className="metric-row">
                    <dt>{metric.label}</dt>
                    <dd>
                      <strong>{metric.value}</strong>
                      {metric.note ? <small>{metric.note}</small> : null}
                      <span className="confidence">{metric.confidence ?? "verified"}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            ) : (
              <div className="metric-empty">
                <h3>Tidak ada metrik publik yang saya tunjukkan.</h3>
                <p>
                  Ini catatan experience/foundation/produk. Metrik teknisnya bisa
                  tidak dimpublikasikan karena repo, produk, atau batas internal.
                  Yang tetap dibahas: masalah, akar, keputusan, dan batas.
                </p>
              </div>
            )}
            <div className="stack-block">
              <p className="eyebrow">Stack / tags</p>
              <div className="tag-list">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <p className="stack-text">{project.stack.join(" / ")}</p>
            </div>
          </div>

          <aside className="decision-panel">
            <p className="eyebrow">Verdict</p>
            <h3>{project.verdict}</h3>
            <div className="decision-meta">
              <span>Updated</span>
              <strong>{project.updated}</strong>
            </div>
            <div className="decision-meta">
              <span>Scope</span>
              <strong>{project.scope}</strong>
            </div>
            {project.privacy ? (
              <div className="privacy-callout">
                <p className="eyebrow">Privasi / catatan</p>
                <p>{project.privacy}</p>
              </div>
            ) : null}
          </aside>
        </div>

        <div className="detail-links">
          <div>
            <p className="eyebrow">Links publik</p>
            {project.links.length ? (
              <ul className="link-list">
                {project.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} rel="noreferrer" target="_blank">
                      {link.label}
                      <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="muted">
                Tidak ada repo/link publik untuk project ini. Ini bukan dead link;
                ini batas publikasi.
              </p>
            )}
          </div>
          <div className="detail-links-foot">
            <Link className="button" href="/work">
              Kembali ke ledger
            </Link>
            <Link className="text-link" href="/journey">
              Lihat jejak →
            </Link>
          </div>
        </div>
      </section>

      {project.slug === "jekoor" ? (
        <section className="section version-section" aria-labelledby="jekoor-version-title">
          <SectionHeading
            index="02"
            id="jekoor-version-title"
            eyebrow="02 / Versioning & publication"
            title="Versi, actual metadata, dan gate publik."
            note="Beda planning/evaluation gate vs metadata actual. Yang publik baru setelah gate."
          />
          <div className="version-grid">
            {jekoorVersionRows.map((row) => (
              <article className="version-card" key={row.category}>
                <p className="eyebrow">{row.category}</p>
                <h3>{row.version}</h3>
                <p>
                  <strong>Actual:</strong> {row.actual}
                </p>
                <p className="version-note">{row.note}</p>
              </article>
            ))}
          </div>
          <div className="version-note-block">
            <p>
              <strong>Actual metadata:</strong> {jekoorActualMetadata}
            </p>
            <p>
              <strong>Public promotion:</strong> {jekoorPublicPromotion}
            </p>
          </div>
        </section>
      ) : null}

      <section className="section related-section" aria-labelledby="related-title">
        <SectionHeading
          index="03"
          id="related-title"
          eyebrow="Related / catatan & proyek"
          title="Baca satu langkah lagi."
          note="Catatan field yang terkait, lalu proyek lain di tahun yang sama atau spotlight."
        />
        <div className="related-grid">
          <div className="related-panel">
            <p className="eyebrow">Field notes</p>
            <h3>{relatedNotes.length ? "Catatan untuk project ini." : "Belum ada catatan terpisah."}</h3>
            {relatedNotes.length ? (
              <ul className="related-list">
                {relatedNotes.slice(0, 3).map((note) => (
                  <li key={note.slug}>
                    <Link href="/notes">
                      <span>{note.index}</span>
                      <strong>{note.title}</strong>
                      <small>{note.year} · {note.visibility}</small>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="muted">
                Tidak ada field note khusus. Lihat catatan lain di /notes atau
                jejak 2020–2026.
              </p>
            )}
          </div>

          <div className="related-panel">
            <p className="eyebrow">Proyek lain</p>
            <h3>{relatedProjects.length ? "Lingkup yang berdekatan." : "Spotlight lain."}</h3>
            <ul className="related-list">
              {(relatedProjects.length ? relatedProjects : relatedSpotlight).map((item) => (
                <li key={item.slug}>
                  <Link href={`/work/${item.slug}`}>
                    <span>{item.index}</span>
                    <strong>{item.title}</strong>
                    <small>{item.statusLabel} · {item.year}</small>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
