import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import {
  benchmarks,
  computeItems,
  platforms,
  tooling,
} from "@/content/uses";

export const metadata = {
  title: "Lab / compute & tooling",
  description:
    "Lab Arya: Kaggle GPU/TPU/CPU, GitHub Actions CI, Hugging Face Hub, Vercel, Termux/PC, dan benchmark Kawi-200M dengan label kepastian.",
  alternates: { canonical: "/lab" },
};

export default function LabPage() {
  return (
    <>
      <section className="page-hero page-hero-lab">
        <div className="page-hero-copy">
          <p className="kicker">Lab / compute & tooling</p>
          <h1>
            Budget nol, <em>bukan tanpa batas.</em>
          </h1>
          <p className="hero-lede">
            Kuota gratis dan infrastruktur publik dipakai sesuai jalur. Training/benchmark
            di GPU/TPU; test/lint dan pipeline ringan di CPU/CI. Batas dan label
            kepastian ditulis, bukan disembunyikan.
          </p>
          <div className="hero-actions">
            <Link className="button" href="/manual">
              Buka manual / agent
            </Link>
            <Link className="button button-ghost" href="/work/kawi-200m">
              Kawi-200M / audit
            </Link>
          </div>
        </div>
        <aside className="page-aside" aria-label="Ringkasan lab">
          <div className="aside-row">
            <span>GPU utama</span>
            <strong>2× T4</strong>
          </div>
          <div className="aside-row">
            <span>TPU eksperimen</span>
            <strong>fifth-gen</strong>
          </div>
          <div className="aside-row">
            <span>CPU / CI</span>
            <strong>GitHub Actions</strong>
          </div>
          <div className="aside-row">
            <span>Hub</span>
            <strong>Hugging Face</strong>
          </div>
          <p className="aside-note">
            Kuota dan konfigurasi bisa berubah. Angka lab ini adalah snapshot
            27 Desember 2026, bukan janji kuota permanen.
          </p>
        </aside>
      </section>

      <section className="section lab-compute" aria-labelledby="compute-title">
        <SectionHeading
          index="01"
          id="compute-title"
          eyebrow="Compute / jalur"
          title="Kuota dipakai sesuai pekerjaan."
          note="Training/benchmark di akselerator; test/lint dan proses ringan di CPU/CI. Ini mencegah kuota GPU terbuang."
        />
        <div className="compute-grid">
          {computeItems.map((item) => (
            <article className="compute-card" key={item.name}>
              <div className="card-topline">
                <span className="card-index">{computeItems.indexOf(item) + 1}</span>
                <span className="status-pill">{item.specs}</span>
              </div>
              <h3>{item.name}</h3>
              <p className="card-scope">{item.quota}</p>
              <p>{item.use}</p>
              <p className="compute-note">
                <span>Batas / catatan</span>
                {item.note}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="section lab-benchmarks" aria-labelledby="benchmarks-title">
        <SectionHeading
          index="02"
          id="benchmarks-title"
          eyebrow="Benchmark / public"
          title="Angka, sumber, dan label."
          note="Dua baris: throughput Kawi-200M dan estimasi pretrain; klaster eksperimen: jekoor-pipeline, jekoor-corpus, jekoor-tokens, dan jekoor-50m saling terhubung sebagai bahan uji coba pipeline dan racikan Kaggle. Tidak berhubungan dengan Jekoor 80M. Publik, in progress, bukan rilis final. Estimasi tidak dipaksa terlihat sebagai fakta."
        />
        <div className="benchmark-wrap">
          <table className="benchmark-table">
            <thead>
              <tr>
                <th scope="col">Item</th>
                <th scope="col">Nilai</th>
                <th scope="col">Catatan</th>
                <th scope="col">Kepastian</th>
              </tr>
            </thead>
            <tbody>
              {benchmarks.map((benchmark) => (
                <tr key={benchmark.label}>
                  <th scope="row">{benchmark.label}</th>
                  <td><strong>{benchmark.value}</strong></td>
                  <td>{benchmark.note}</td>
                  <td>
                    <span className={`confidence confidence-${benchmark.confidence}`}>
                      {benchmark.confidence}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="benchmark-foot">
          <p className="muted">
            Throughput 16.183,3 tok/s dari mb2_acc8_gc_off (2× T4); konfigurasi
            lain OOM/lambat. Estimasi 34–39 jam bukan hasil run penuh.
          </p>
          <Link className="text-link" href="/work/kawi-200m">
            Baca detail Kawi-200M →
          </Link>
        </div>
      </section>

      <section className="section lab-platforms" aria-labelledby="platforms-title">
        <SectionHeading
          index="03"
          id="platforms-title"
          eyebrow="Platform & tooling"
          title="Infrastruktur yang dipakai."
          note="Hub, hosting, lokal, dan orkestrasi agent. Bukan daftar semua tools; yang relevan."
        />
        <div className="platform-grid">
          {platforms.map((platform) => (
            <article className="platform-card" key={platform.name}>
              <h3>{platform.name}</h3>
              <p>{platform.use}</p>
            </article>
          ))}
        </div>
        <div className="toolbar">
          <p className="eyebrow">Tooling</p>
          <div className="tool-list">
            {tooling.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="section lab-rules" aria-labelledby="lab-rules-title">
        <SectionHeading
          index="04"
          id="lab-rules-title"
          eyebrow="Rules / privasi & biaya"
          title="Apa yang tidak masuk lab."
          note="Repo jekoor-pipeline GitHub publik; benchmark/incident internal dan klaster eksperimen publik (in progress), bukan rilis final. Biaya/kuota ditulis sebagai snapshot."
        />
        <div className="rules-grid">
          <article>
            <p className="eyebrow">Publik / batas</p>
            <h3>jekoor-pipeline: GitHub repo publik; full 2B training not run.</h3>
            <p>
              Repo jekoor-pipeline GitHub publik + tokenizer publik; Jekoor logic model publik,
              full 2B training not run; Klaster eksperimen: jekoor-pipeline, jekoor-corpus, jekoor-tokens, dan jekoor-50m saling terhubung sebagai bahan uji coba pipeline dan racikan Kaggle. Tidak berhubungan dengan Jekoor 80M. Publik, in progress, bukan rilis final.
              Audit, benchmark, dan incident internal tetap tidak dipublikasikan.
            </p>
          </article>
          <article>
            <p className="eyebrow">Estimasi</p>
            <h3>Estimasi tidak disamarkan dengan hasil.</h3>
            <p>
              Angka dengan label ESTIMATED harus bisa dibedakan dari angka
              terukur. Kalau tidak ada run, tidak ada angka.
            </p>
          </article>
          <article>
            <p className="eyebrow">Archive</p>
            <h3>Repo dihapus = tanpa link mati.</h3>
            <p>
              Kawi-200M dihapus; halaman ini rekonsiliasi keputusan/temuan, bukan
              link repo. arya-site diarsipkan.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
