import Link from "next/link";
import { projects } from "@/content/projects";
import { phases, stuckItems } from "@/content/timeline";
import { agentPrinciples } from "@/content/system";
import { computeItems } from "@/content/uses";
import { WorkLedger } from "@/components/work-ledger";
import { StatusStamp } from "@/components/status-stamp";
import { SectionHeading } from "@/components/section-heading";

const marqueeItems = [
  "Kawi-100M",
  "Kawi-200M",
  "agent-playbook",
  "Jekoor",
  "BPE",
  "PyTorch",
  "Kaggle T4×2",
  "TPU v5e-8",
  "Hugging Face",
  "Vercel",
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">
              Arya Septian Anggara · LLM builder / independent researcher
            </p>
            <h1 className="hero-title">
              Saya membangun model bahasa <em>dari nol</em>.
            </h1>
            <p className="hero-lede">
              Korpus, tokenizer, arsitektur, training, evaluasi, dan rilis. Tanpa
              pretrained weight, distilasi, atau API pihak ketiga — dan catatan
              jujur soal apa yang berhenti.
            </p>
            <div className="hero-cta">
              <Link href="/work" className="button button--solid">
                Lihat karya
              </Link>
              <Link href="/journey" className="button button--ghost">
                Baca jejak
              </Link>
            </div>
          </div>

          <aside className="ledger-card" aria-label="Status proyek">
            <div className="ledger-head">
              <span>Status ledger</span>
              <span>27 Des 2026</span>
            </div>
            {projects.map((project) => (
              <Link
                href={`/work/${project.slug}`}
                className="ledger-row"
                key={project.slug}
              >
                <span className="ledger-title">
                  {project.title}
                  <StatusStamp
                    status={project.status}
                    label={project.statusLabel}
                  />
                </span>
                <span className="ledger-fact">
                  {project.metrics[0]?.value ?? "—"}
                </span>
                <span className="ledger-arrow" aria-hidden="true">
                  ↗
                </span>
              </Link>
            ))}
            <div className="ledger-foot">
              <span>Setiap angka punya sumber</span>
              <Link href="/work">Lihat /work →</Link>
            </div>
          </aside>
        </div>
        <div className="hero-ghost" aria-hidden="true">
          2026
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <span key={`${item}-${index}`}>
              {item} <i>✳</i>
            </span>
          ))}
        </div>
      </div>

      <section className="section" id="about">
        <div className="wrap">
          <SectionHeading
            index="01"
            label="Tentang / prinsip"
            title="Yang saya butuhkan untuk membangun sesuatu."
            intro="Waktu, data, dan alat yang bisa diulang. Saya tidak suka menyebut diri engineer sebelum ada bukti; karena itu pekerjaan saya berbentuk proyek yang bisa dibuka, dilatih, diuji, dan dirilis — termasuk bagian yang gagal."
          />
          <div className="principle-list">
            {[
              {
                id: "01",
                title: "Zero-budget builder",
                text: "Kuota gratis dan infrastruktur publik bukan alasan menyembunyikan biaya. Batas itu dirancang sejak awal: apa yang dilatih di GPU, apa yang diproses di CPU, dan mana yang dulu tidak masuk jalur.",
              },
              {
                id: "02",
                title: "Evidence over hype",
                text: "Setiap angka dan klaim punya sumber. Yang tidak bisa dilacak diberi label ESTIMATED, UNVERIFIED, atau tidak dicantumkan. Hasil jujur lebih berguna daripada yang terlihat hebat.",
              },
              {
                id: "03",
                title: "Solo-team discipline",
                text: "Branch per fitur/kategori, PR, linting/CI otomatis, dan keputusan diperbarui di tempat. Proyek solo tetap butuh disiplin rekayasa, bukan sekadar semangat.",
              },
              {
                id: "04",
                title: "Cross-platform by default",
                text: "Kode dan pipeline dirancang untuk jalan di Termux, PC, Kaggle, dan GitHub Actions. Lingkungan kerja adalah bagian dari desain, bukan pelengkap.",
              },
            ].map((item) => (
              <article className="principle-row" key={item.id}>
                <span className="principle-id">{item.id}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper-2" id="work">
        <div className="wrap">
          <SectionHeading
            index="02"
            label="Karya"
            title="Empat proyek, satu keputusan berhenti."
            intro="Dua proyek publik, satu sistem kerja untuk agent, dan satu proyek privat. Semua punya jejak; yang tidak bisa dilacak tidak saya masukkan."
          />
          <WorkLedger projects={projects} />
          <div className="section-foot">
            <Link href="/work" className="text-link">
              Semua proyek + filter →
            </Link>
            <span>04 project · diperbarui 27 Des 2026</span>
          </div>
        </div>
      </section>

      <section className="section" id="journey">
        <div className="wrap">
          <SectionHeading
            index="03"
            label="Jejak"
            title="Dari laskar kecil sampai keputusan berhenti."
            intro="Tahun 2026 bukan lomba, tapi ledger: fondasi, pembuktian, kegagalan, dan keputusan. Ini potongan pendeknya; lengkapnya ada di halaman Jejak."
          />
          <div className="teaser-list">
            {phases.slice(0, 4).map((phase) => (
              <a className="teaser-row" href="/journey" key={phase.title}>
                <span className={`tone-dot tone-dot--${phase.tone}`} aria-hidden="true" />
                <span className="teaser-period">{phase.period}</span>
                <span className="teaser-title">{phase.title}</span>
                <span className="teaser-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
          </div>
          <div className="section-foot">
            <Link href="/journey" className="text-link">
              Semua fase + catatan stuck →
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--dark" id="system">
        <div className="wrap">
          <SectionHeading
            index="04"
            label="Sistem"
            title="Cara saya arahkan agent."
            intro="Agent bukan otak mutlak. Dia bekerja dengan cek silang, label kepastian, batas keputusan, dan catatan yang hidup."
          />
          <div className="teaser-list teaser-list--dark">
            {agentPrinciples.slice(0, 3).map((principle) => (
              <a className="teaser-row" href="/system" key={principle.id}>
                <span className="tone-dot tone-dot--build" aria-hidden="true" />
                <span className="teaser-period">{principle.id}</span>
                <span className="teaser-title">{principle.title}</span>
                <span className="teaser-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
          </div>
          <div className="section-foot section-foot--dark">
            <Link href="/system" className="text-link">
              Baca sistem lengkap →
            </Link>
            <span>6 prinsip + batas keputusan</span>
          </div>
        </div>
      </section>

      <section className="section" id="uses">
        <div className="wrap">
          <SectionHeading
            index="05"
            label="Setup"
            title="Kuota gratis, dipakai sengaja."
            intro="GPU/TPU untuk training dan benchmark; CPU untuk data dan CI. Tujuannya memastikan kuota tidak terbuang untuk kerja yang bisa dijalankan di lain tempat."
          />
          <div className="teaser-list">
            {computeItems.slice(0, 3).map((item) => (
              <a className="teaser-row" href="/uses" key={item.name}>
                <span className="tone-dot tone-dot--decide" aria-hidden="true" />
                <span className="teaser-period">01</span>
                <span className="teaser-title">{item.name}</span>
                <span className="teaser-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
          </div>
          <div className="section-foot">
            <Link href="/uses" className="text-link">
              Detail compute & benchmark →
            </Link>
          </div>
        </div>
      </section>

      <section className="contact-cta" id="contact">
        <div className="wrap contact-cta-inner">
          <div>
            <p className="eyebrow">Kontak</p>
            <h2>
              Ada yang ingin dibangun, diteliti, atau dibahas?
            </h2>
            <p className="contact-lede">
              Email langsung terbuka. Untuk kolaborasi riset, proyek open source,
              atau chat.
            </p>
          </div>
          <div className="contact-cta-side">
            <Link href="/contact" className="button button--solid">
              Buka halaman kontak
            </Link>
            <Link href={`mailto:${"aryasep.anggara@gmail.com"}`} className="text-link">
              aryasep.anggara@gmail.com
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}