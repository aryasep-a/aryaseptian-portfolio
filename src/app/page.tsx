import Link from "next/link";
import { projects } from "@/content/projects";
import { phases } from "@/content/timeline";
import { agentPrinciples } from "@/content/system";
import { computeItems } from "@/content/uses";
import { WorkLedger } from "@/components/work-ledger";
import { SectionHeading } from "@/components/section-heading";
import { QueryEvidence, type EvidenceItem } from "@/components/query-evidence";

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

const evidenceItems: EvidenceItem[] = [
  {
    title: "Kawi-100M",
    href: "/work/kawi-100m",
    type: "Project / 01",
    text: "LLM 100M dari nol; corpus 11.73B token, val loss 2.3052, base dan instruct terbit.",
    tags: ["LLM", "Indonesia", "Released"],
    confidence: "verified",
  },
  {
    title: "Keputusan berhenti: Kawi-200M",
    href: "/journey#kawi-200m",
    type: "Decision / 02",
    text: "Audit 5.2/10 dan 27 temuan; di-archive dan dihapus setelah audit penuh.",
    tags: ["archived", "audit", "kill decision"],
    confidence: "archived",
  },
  {
    title: "agent-playbook",
    href: "/work/agent-playbook",
    type: "System / 03",
    text: "60 skill universal, pytest 30 passed, dan CI aktif; sistem kerja, bukan prompt instan.",
    tags: ["agent", "CI", "skills"],
    confidence: "verified",
  },
  {
    title: "Jekoor / tokenizer 32k",
    href: "/work/jekoor",
    type: "Private / 04",
    text: "Ladder 50M→100M→200M privat; tokenizer 32k publik di Hugging Face.",
    tags: ["private", "tokenizer", "ladder"],
    confidence: "private",
  },
  {
    title: "Prinsip evidence",
    href: "/#about",
    type: "Principle",
    text: "Setiap angka punya sumber; tanpa bukti tidak dicantumkan, jadinya hanya ESTIMATED atau tidak masuk.",
    tags: ["evidence", "principle"],
    confidence: "verified",
  },
  {
    title: "Sistem agent",
    href: "/system",
    type: "System / 05",
    text: "Gate kualitas, batas keputusan, dan catatan hidup; bukan prompt instan.",
    tags: ["agent", "gates", "playbook"],
    confidence: "verified",
  },
  {
    title: "Compute zero-budget",
    href: "/uses",
    type: "Setup / 06",
    text: "GPU/TPU untuk training, CPU untuk data/CI; kuota gratis dipakai sengaja.",
    tags: ["compute", "Kaggle", "TPU"],
    confidence: "verified",
  },
];

export default function Home() {
  return (
    <>
      <section className="hero hero--desk">
        <div className="wrap">
          <div className="hero-topline">
            <span>AI/ML ENGINEER / LLM FROM SCRATCH</span>
            <span>ARCHIVE 2027 / 27 DES</span>
          </div>

          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow hero-eyebrow">
                Arya Septian Anggara · Indonesia
              </p>
              <h1 className="hero-title">
                Saya membangun model bahasa <em>dari nol</em>.
              </h1>
              <p className="hero-lede">
                Pretraining, tokenizer, SFT, evaluasi, dan rilis — plus catatan
                jujur soal retrieval/agent dan tempat berhenti. Tanpa pretrained
                weight, distilasi, atau API pihak ketiga di Kawi.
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

            <QueryEvidence items={evidenceItems} />
          </div>

          <div className="catalog-strip">
            <div className="catalog-strip-head">
              <span>Index / 04 entries</span>
              <span>Tap a folio →</span>
            </div>
            <div className="catalog-strip-grid">
              {projects.map((project) => (
                <Link
                  className="catalog-entry"
                  href={`/work/${project.slug}`}
                  key={project.slug}
                >
                  <span className="catalog-folio">{project.index}</span>
                  <span className="catalog-main">
                    <span className="catalog-title">{project.title}</span>
                    <span className="catalog-meta">{project.eyebrow}</span>
                  </span>
                  <span className="catalog-status">{project.statusLabel}</span>
                  <span className="catalog-arrow" aria-hidden="true">
                    ↗
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="hero-ghost" aria-hidden="true">
          04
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
          <div className="catalog-toolbar">
            <span>Index of work / 04 entries</span>
            <span>Filter by visibility / status</span>
          </div>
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
            <Link
              href={`mailto:${"aryasep.anggara@gmail.com"}`}
              className="text-link"
            >
              aryasep.anggara@gmail.com
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}