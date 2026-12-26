import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
import { FlowDiagram, LadderDiagram } from "@/components/flow-diagram";
import { StatusStamp } from "@/components/status-stamp";
import { SectionHeading } from "@/components/section-heading";

const confidenceText = {
  verified: "VERIFIED",
  estimated: "ESTIMATED",
  private: "PRIVATE",
  archived: "ARCHIVED",
} as const;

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
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function CasePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const links = (
    <section className="case-section">
      <div className="wrap wrap--prose">
        <SectionHeading index="05" label="Link" title="Terdokumentasi publik." />
        {project.links.length > 0 ? (
          <div className="link-list">
            {project.links.map((link) => (
              <a href={link.href} target="_blank" rel="noreferrer" key={link.href}>
                {link.label}
                <span>↗</span>
              </a>
            ))}
          </div>
        ) : (
          <div className="work-note">
            <p>
              Tidak ada link publik. Proyek ini di-archive dan dihapus; yang
              tersedia adalah catatan keputusan dan temuan ini. Rujukan ke{" "}
              <Link href="/work/kawi-100m">Kawi-100M</Link> tetap berlaku untuk
              konteks.
            </p>
          </div>
        )}
      </div>
    </section>
  );

  return (
    <article className="case-page">
      <header className="case-head">
        <div className="wrap">
          <Link href="/work" className="back-link">
            ← Semua karya
          </Link>
          <div className="case-topline">
            <span>{project.index} / 04</span>
            <span>{project.visibility}</span>
          </div>
          <p className="eyebrow">{project.eyebrow}</p>
          <h1>{project.title}</h1>
          <p className="case-summary">{project.summary}</p>

          <div className="case-meta">
            <div>
              <span>Status</span>
              <StatusStamp status={project.status} label={project.statusLabel} />
            </div>
            <div>
              <span>Tahun</span>
              <p>{project.year}</p>
            </div>
            <div>
              <span>Lingkup</span>
              <p>{project.scope}</p>
            </div>
            <div>
              <span>Update</span>
              <p>{project.updated}</p>
            </div>
          </div>

          <blockquote className="case-verdict">
            <p>{project.verdict}</p>
          </blockquote>
        </div>
      </header>

      {project.slug === "kawi-100m" && (
        <>
          <section className="case-section">
            <div className="wrap wrap--prose">
              <SectionHeading
                index="01"
                label="Latar"
                title="Membuktikan siklus, bukan sekadar angka."
              />
              <p>
                Kawi-100M adalah bukti bahwa siklus LLM dari nol bisa selesai
                dengan free tier: BPE tokenizer, korpus 11,73 miliar token,
                pretraining 10.000 langkah, SFT 28.598 pasangan, evaluasi, dan
                ekspor. Base v0.5.0 dan Instruct v1.0.0 (eksperimen) sudah
                terbit, dengan demo Space publik.
              </p>
              <p>
                Yang penting bukan hanya angka, tapi keterbatasan.{" "}
                <em>Instruction-following</em> masih lemah, evals code base rendah,
                dan Instruct bukan model yang saya rekomendasikan untuk tugas
                produktif. Itu ditulis terbuka, bukan disembunyikan di akhir
                laporan.
              </p>
            </div>
          </section>

          <section className="case-section">
            <div className="wrap">
              <SectionHeading
                index="02"
                label="Arsitektur"
                title="Pipeline yang bisa diulang."
                intro="Dari mentah sampai bobot: setiap tahap punya input dan output, bukan sekadar perasaan bahwa training jalan."
              />
              <FlowDiagram
                nodes={[
                  { label: "Raw text", sublabel: "korpus 11.73B" },
                  { label: "Cleaning", sublabel: "dedup / decontam" },
                  { label: "BPE", sublabel: "tokenizer" },
                  { label: "Pack / shard", sublabel: "sertifikasi data" },
                  { label: "Pretrain", sublabel: "10.000 langkah" },
                  { label: "Eval / export", sublabel: "metrik + safetensors", accent: true },
                ]}
                caption="Alur pipeline Kawi-100M dari korpus mentah ke evaluasi dan ekspor."
              />
              <div className="case-grid">
                <div>
                  <h3>Yang saya bangun</h3>
                  <ul>
                    <li>Pipeline BPE + korpus bilingual ID–EN dan code.</li>
                    <li>Arsitektur gaya Llama-style: RMSNorm, RoPE, SwiGLU, GQA.</li>
                    <li>Pretraining 10.000 langkah dengan val loss 2.3052.</li>
                    <li>SFT 28.598 pasangan / empat iterasi dan ekspor safetensors.</li>
                  </ul>
                </div>
                <div>
                  <h3>Batas yang saya catat</h3>
                  <ul>
                    <li>Instruction-following belum kuat untuk tugas berorientasi agent.</li>
                    <li>Evals code base rendah; jangan simpulkan kemampuan umum dari satu set.</li>
                    <li>Instruct eksperimental; ukur task spesifik sebelum dipakai.</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section className="case-section">
            <div className="wrap">
              <SectionHeading
                index="03"
                label="Angka"
                title="Yang bisa dicek."
                intro="Setiap baris punya label kepastian. Angka tanpa sumber tidak masuk daftar."
              />
              <div className="metrics-grid">
                {project.metrics.map((metric) => (
                  <div className="metric" key={metric.label}>
                    <span className="metric-label">{metric.label}</span>
                    <strong>{metric.value}</strong>
                    {metric.note && <span className="metric-note">{metric.note}</span>}
                    <span className={`metric-confidence metric-confidence--${metric.confidence ?? "verified"}`}>
                      {confidenceText[metric.confidence ?? "verified"]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="case-section">
            <div className="wrap wrap--prose">
              <SectionHeading
                index="04"
                label="Keputusan"
                title="Kenapa freeze, bukan terus tuning."
              />
              <ul>
                <li>
                  <strong>From scratch</strong> karena tujuan saya memahami siklus
                  LLM, bukan memakai model siap pakai.
                </li>
                <li>
                  <strong>100M</strong> dipilih agar realistis di free tier dan
                  tetap bisa diuji end-to-end.
                </li>
                <li>
                  <strong>SFT plateau</strong>: beberapa iterasi tidak memberi
                  naik yang cukup, jadi dokumentasikan alih-alih menambah
                  kompleksitas.
                </li>
                <li>
                  <strong>Freeze</strong> karena update lanjutan tidak memberi
                  nilai relatif dibanding meneruskan ke pendekatan berikutnya.
                </li>
              </ul>
            </div>
          </section>

          {links}
        </>
      )}

      {project.slug === "kawi-200m" && (
        <>
          <section className="case-section case-section--archive">
            <div className="wrap">
              <div className="archive-head">
                <div>
                  <p className="eyebrow">Kenapa saya berhenti</p>
                  <h2>Beban, temuan, dan batas compute.</h2>
                </div>
                <StatusStamp status="archived" label="Archived / dihapus" />
              </div>
              <p>
                Setelah 2B corpus, benchmark 2×T4, smoke 50M, dan SFT golden,
                audit 99/99 file memberi 5,2/10 dengan 27 temuan. Beban
                maintenance, temuan P0 yang berat, dan batas free tier membuat
                lanjut lebih mahal daripada berhenti. Kawi-200M di-archive dan
                dihapus pada 27 Des 2026.
              </p>
            </div>
          </section>

          <section className="case-section">
            <div className="wrap">
              <SectionHeading
                index="01"
                label="Langkah"
                title="Yang sempat dilewati."
              />
              <ol className="step-list">
                <li>
                  <span>01</span>
                  <div>
                    <h3>Reset repo total (23 Des)</h3>
                    <p>Mulai Gen 1 independen, bahasa Indonesia, ~200M parameter.</p>
                  </div>
                </li>
                <li>
                  <span>02</span>
                  <div>
                    <h3>Korpus 2B di CPU (25 Des)</h3>
                    <p>2.202.065.740 token / 3.087.026 dokumen, 0 GPU hours.</p>
                  </div>
                </li>
                <li>
                  <span>03</span>
                  <div>
                    <h3>Tokenizer byte-level BPE 24.576</h3>
                    <p>unk 0.0, round-trip 1.0, 8 special token.</p>
                  </div>
                </li>
                <li>
                  <span>04</span>
                  <div>
                    <h3>Smoke 50M & SFT golden</h3>
                    <p>198.210.816 unique trainable params; 550 record approved v2.1.0.</p>
                  </div>
                </li>
                <li>
                  <span>05</span>
                  <div>
                    <h3>Benchmark 2×T4</h3>
                    <p>mb2_acc8_gc_off: 16.183,3 tok/s; peak 8.961 GB/T4; estimasi 34–39 jam untuk 2B.</p>
                  </div>
                </li>
                <li>
                  <span>06</span>
                  <div>
                    <h3>Full audit</h3>
                    <p>99/99 file; skor 5,2/10; 27 temuan (2 Critical, 7 High, 11 Medium, 7 Low).</p>
                  </div>
                </li>
                <li>
                  <span>07</span>
                  <div>
                    <h3>Archive & stop (27 Des)</h3>
                    <p>Sunk cost diputuskan untuk berhenti; fokus bergeser ke Jekoor.</p>
                  </div>
                </li>
              </ol>
            </div>
          </section>

          <section className="case-section">
            <div className="wrap">
              <SectionHeading
                index="02"
                label="Angka"
                title="Audit dan benchmark."
              />
              <FlowDiagram
                nodes={[
                  { label: "Reset", sublabel: "23 Des" },
                  { label: "2B corpus", sublabel: "CPU-only" },
                  { label: "Tokenizer", sublabel: "24.576" },
                  { label: "Smoke 50M", sublabel: "198.2M params" },
                  { label: "2×T4", sublabel: "16.183,3 tok/s" },
                  { label: "Audit", sublabel: "5.2/10 · 27 temuan", accent: true },
                ]}
                caption="Alur proyek Kawi-200M dari reset hingga audit dan keputusan berhenti."
              />
              <div className="metrics-grid">
                {project.metrics.map((metric) => (
                  <div className="metric" key={metric.label}>
                    <span className="metric-label">{metric.label}</span>
                    <strong>{metric.value}</strong>
                    {metric.note && <span className="metric-note">{metric.note}</span>}
                    <span className={`metric-confidence metric-confidence--${metric.confidence ?? "verified"}`}>
                      {confidenceText[metric.confidence ?? "verified"]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="case-section">
            <div className="wrap wrap--prose">
              <SectionHeading
                index="03"
                label="Pelajaran"
                title="Yang saya bawa ke berikutnya."
              />
              <ul>
                <li>
                  <strong>Reliability sebelum scale</strong>: checkpoint atomic,
                  dataset shard-aware, dan step counter benar lebih penting dari
                  menambah model.
                </li>
                <li>
                  <strong>Versioning & living decisions</strong>: kode dan dokumen
                  harus sinkron; keputusan diupdate di tempat.
                </li>
                <li>
                  <strong>Pisahkan jalur CPU vs akselerator</strong>: test/lint di
                  GitHub Actions, Kaggle khusus training/benchmark.
                </li>
                <li>
                  <strong>Berhenti adalah keputusan teknik</strong>: ketika
                  maintenance melebihi nilai, archive dan pindah ke strategi yang
                  lebih efisien.
                </li>
              </ul>
            </div>
          </section>

          {links}
        </>
      )}

      {project.slug === "agent-playbook" && (
        <>
          <section className="case-section">
            <div className="wrap wrap--prose">
              <SectionHeading
                index="01"
                label="Latar"
                title="Sistem kerja, bukan prompt instan."
              />
              <p>
                agent-playbook lahir dari pengalaman stuck dan audit sendirian.
                Ini 60 skill universal & project-neutral untuk AI coding agent,
                dibagi core (19), engineering (16), dan ai-ml (25), mengikuti
                standar agentskills.io dan layout resmi Hermes Agent.
              </p>
              <p>
                Setiap skill punya input, langkah, output, dan gate kualitas —
                bukan sekadar instruksi. Reles v1.0.0, lolos validasi, pytest 30
                passed, dan GitHub Actions CI aktif.
              </p>
            </div>
          </section>

          <section className="case-section">
            <div className="wrap">
              <SectionHeading
                index="02"
                label="Arsitektur"
                title="Dari skill ke gate."
              />
              <FlowDiagram
                nodes={[
                  { label: "60 skill", sublabel: "universal" },
                  { label: "3 kategori", sublabel: "core / eng / ai-ml" },
                  { label: "SKILL.md", sublabel: "input + langkah + output" },
                  { label: "refs / scripts", sublabel: "bukti & tooling" },
                  { label: "validate", sublabel: "validate_skills.py" },
                  { label: "CI / release", sublabel: "pytest 30 / v1.0.0", accent: true },
                ]}
                caption="Alur agent-playbook dari katalog skill ke validasi dan reles."
              />
              <div className="case-grid">
                <div>
                  <h3>Isi</h3>
                  <ul>
                    <li>60 skill lintas core, engineering, dan ai-ml.</li>
                    <li>Format project-neutral; tidak mengekang nama repo/path lokal.</li>
                    <li>Validasi skrip dan test sebelum dipakai.</li>
                  </ul>
                </div>
                <div>
                  <h3>Validasi</h3>
                  <ul>
                    <li><code>scripts/validate_skills.py</code> lolos.</li>
                    <li><code>pytest</code> 30 passed.</li>
                    <li>GitHub Actions CI aktif pada reles v1.0.0.</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section className="case-section">
            <div className="wrap wrap--prose">
              <SectionHeading
                index="03"
                label="Keputusan"
                title="Kenapa project-neutral."
              />
              <p>
                Skill yang mengekang nama repo atau path lokal cepat mati saat
                dipakai proyek berikutnya. Karena itu playbook berbasis prinsip
                dan parameter, bukan konfigurasi khusus satu repo. Ini juga
                membuatnya bisa dipakai oleh agent lain, bukan hanya saya.
              </p>
            </div>
          </section>

          {links}
        </>
      )}

      {project.slug === "jekoor" && (
        <>
          <section className="case-section case-section--private">
            <div className="wrap">
              <div className="private-head">
                <div>
                  <p className="eyebrow">Privat</p>
                  <h2>Keputusan strategi, bukan pameran detail.</h2>
                </div>
                <StatusStamp status="private" label="Privat" />
              </div>
              <p>
                Jekoor memakai pendekatan baru: berhenti menulis semua dari nol,
                memakai library/tools yang matang, dan naik tangga 50M → 100M →
                200M dengan satu korpus serta repretrain. Korpus DataTrove
                diproses di Kaggle CPU; tokenizer 32k adalah artifact publik.
              </p>
            </div>
          </section>

          <section className="case-section">
            <div className="wrap">
              <SectionHeading
                index="01"
                label="Strategi"
                title="Satu korpus, tiga titik."
              />
              <LadderDiagram caption="Tangga Jekoor dari 50M ke 200M dengan satu korpus dan repretrain." />
              <div className="case-grid">
                <div>
                  <h3>Yang publik</h3>
                  <ul>
                    <li>Organisasi HF Jekoor dan tokenizer 32k.</li>
                    <li>Ladder strategi dan status privat sampai final production.</li>
                  </ul>
                </div>
                <div>
                  <h3>Yang tidak dipublikasikan</h3>
                  <ul>
                    <li>Audit internal 5,5/10 dan detail pipeline.</li>
                    <li>Kecepatan benchmark, path mismatch, stub TPU.</li>
                    <li>Sumber korpus dan risiko duplikasi.</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section className="case-section">
            <div className="wrap wrap--prose">
              <SectionHeading
                index="02"
                label="Status"
                title="Aktif, tapi tidak semua orang bisa melihatnya."
              />
              <p>
                Proyek tetap aktif di belakang tab. Repo di-reset 25 Des dengan
                konvensi folder bersih, branching per kategori/fase, dan log
                rank-0 yang tidak spam. Rilis publik ditunda sampai final
                production dan fix kritis selesai.
              </p>
            </div>
          </section>

          {links}
        </>
      )}

      <div className="wrap">
        <div className="case-foot">
          <span>Status: {project.statusLabel}</span>
          <Link href="/work">← Kembali ke karya</Link>
        </div>
      </div>
    </article>
  );
}