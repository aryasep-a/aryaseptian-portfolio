import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { agentPlaybook, decisionBoundary, loop } from "@/content/system";

export const metadata = {
  title: "Manual / agent OS",
  description:
    "Manual kerja agent: mutual cross-check, label kepastian, batas autopilot, living decisions, skill project-neutral, dan parallel audit.",
  alternates: { canonical: "/manual" },
};

const livingDecisions = [
  "Kawi-200M: archive & drop setelah audit 5.2/10.",
  "Skala: turun ke tangga 50M/100M/200M, bukan 0.5B–1.5B+.",
  "Jekoor Pipeline: pipeline public + tokenizer v2; logic model public but belum mulai; corpus/tokens private sampai v1.0.0.",
  "CI: test/lint CPU di GitHub Actions; Kaggle untuk training/benchmark.",
  "Tokenisasi: ditahan sampai fix kritis (privat).",
  "Portfolio: rebuild Blueprint 2027; repo lama diarsipkan.",
];

const projectNeutral = [
  "Parameter path/repo, bukan hard-code nama lokal.",
  "Skill berbasis tujuan & gate kualitas, bukan prompt instan.",
  "Contoh yang bisa dijalankan ulang, termasuk data minimal.",
  "Batas: publik, privasi, dan biaya compute eksplisit.",
];

const auditChecks = [
  "Jalur CPU vs akselerator dipisah; kuota tidak terbuang untuk lint/test.",
  "Checkpoint upload atomic; resume/sharding bisa direproduksi.",
  "Versi kode/dokumen sinkron; metrik punya label & sumber.",
  "Kriteria gagal/scale didefinisikan sebelum build.",
  "Audit dan verifikasi paralel dengan kriteria terukur.",
];

export default function ManualPage() {
  return (
    <>
      <section className="page-hero page-hero-manual">
        <div className="page-hero-copy">
          <p className="kicker">Manual / agent OS</p>
          <h1>
            Kerja yang <em>reusable.</em>
          </h1>
          <p className="hero-lede">
            Agent tidak dianggap sumber kebenaran mutlak. Ia berhenti di batas,
            meminta bukti, dan meninggalkan keputusan yang bisa diperbarui. Ini
            manual yang dipakai untuk Kawi, agent-playbook, dan kerja 2026.
          </p>
          <div className="hero-actions">
            <Link className="button" href="/lab">
              Lihat lab / compute
            </Link>
            <Link className="button button-ghost" href="/notes">
              Buka field notes
            </Link>
          </div>
        </div>
        <aside className="page-aside" aria-label="Ringkasan manual">
          <div className="aside-row">
            <span>Prinsip</span>
            <strong>6</strong>
          </div>
          <div className="aside-row">
            <span>Loop</span>
            <strong>{loop.length}</strong>
          </div>
          <div className="aside-row">
            <span>Autonomous</span>
            <strong>{decisionBoundary.autonomous.length}</strong>
          </div>
          <div className="aside-row">
            <span>Ask</span>
            <strong>{decisionBoundary.ask.length}</strong>
          </div>
          <div className="aside-row">
            <span>Playbook</span>
            <strong>v1.0.0</strong>
          </div>
          <p className="aside-note">
            Manual ini bukan alat yang menentukan keputusan bisnis/privasi; itu
            tetap di manusia.
          </p>
        </aside>
      </section>

      <section className="section manual-principles" aria-labelledby="principles-title">
        <SectionHeading
          index="01"
          id="principles-title"
          eyebrow="Prinsip / 6"
          title="Cara kerja, bukan slogan."
          note="Setiap prinsip punya praktik yang bisa dicek. Kalau tidak bisa dicek, belum selesai."
        />
        <div className="principle-grid">
          {[
            {
              id: "01",
              title: "Mutual cross-check",
              text: "AI tidak dianggap sumber kebenaran mutlak. Klaim harus dicek ke kode, output command, atau dokumen resmi primer — dan berani menolak kalau bukti bertentangan.",
              practice: "Setelah jawaban besar, minta bukti: file, log, atau output. Tanpa bukti, tandai UNVERIFIED.",
            },
            {
              id: "02",
              title: "Label kepastian eksplisit",
              text: "Pisahkan VERIFIED, ESTIMATED, dan UNVERIFIED. Angka dan status tidak boleh menyamar sebagai fakta hanya karena terdengar yakin.",
              practice: "Setiap metrik punya sumber dan label. Estimasi wajib disebut estimasi.",
            },
            {
              id: "03",
              title: "Autopilot with decision boundary",
              text: "Agent berani eksekusi teknis yang jelas, tetapi wajib berhenti dan bertanya untuk branding, penamaan akun/org, scope dataset, kebijakan publik, dan tradeoff besar kualitas vs compute.",
              practice: "Kebijakan publik dan scope adalah batas, bukan detail teknis.",
            },
            {
              id: "04",
              title: "Living decisions, no bloat",
              text: "Keputusan lama diperbarui di tempat dengan catatan revisi singkat. Jadi menumpuk daftar konflik baru.",
              practice: "Satu keputusan, satu tempat, revisi singkat.",
            },
            {
              id: "05",
              title: "Reusable & project-neutral",
              text: "Skill dan prompt generik tidak mengekang nama repo/path lokal. Daya pakai harus tetap ada proyek berikutnya.",
              practice: "Parameterkan, bukan hard-code.",
            },
            {
              id: "06",
              title: "Parallel audit & verification",
              text: "Pecah pekerjaan independen ke jalur paralel dan wajibkan kriteria verifikasi terukur sebelum menyimpulkan.",
              practice: "Definisi selesai harus terukur, bukan sekadar langsung.",
            },
          ].map((principle) => (
            <article className="principle-card" key={principle.id}>
              <div className="card-topline">
                <span className="card-index">{principle.id}</span>
                <span className="status-pill">Operating rule</span>
              </div>
              <h3>{principle.title}</h3>
              <p>{principle.text}</p>
              <p className="principle-practice">
                <span>Praktik</span>
                {principle.practice}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="section manual-loop" aria-labelledby="loop-title">
        <SectionHeading
          index="02"
          id="loop-title"
          eyebrow="Loop / intake to record"
          title="Siklus yang tidak boleh bolak-balik."
          note="Intake, verify, decision boundary, act, record, repeat. Tiap langkah punya bukti atau batas."
        />
        <ol className="loop-list">
          {loop.map((step, index) => (
            <li key={step}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{step}</strong>
              <p>
                {index === 0
                  ? "Tentukan scope, batas, dan kriteria gagal."
                  : index === 1
                    ? "Cek ke kode/log/dokumen; tandai confidence."
                    : index === 2
                      ? "Pisahkan kerja otomatis vs yang harus ditanya."
                      : index === 3
                        ? "Jalankan, uji, dan catat output."
                        : index === 4
                          ? "Tulis keputusan/revisi singkat di tempat."
                          : "Ulangi dengan batas baru; jangan menumpuk."}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section manual-boundary" aria-labelledby="boundary-title">
        <SectionHeading
          index="03"
          id="boundary-title"
          eyebrow="Batas / autonomous vs ask"
          title="Kapan agent boleh jalan, kapan harus berhenti."
          note="Teknis yang jelas bisa dieksekusi; branding, scope data, kebijakan publik, dan tradeoff besar harus lewat manusia."
        />
        <div className="boundary-grid">
          <article className="boundary-card boundary-autonomy">
            <p className="eyebrow">Autonomous / teknis jelas</p>
            <h3>Jalankan, tapi buktikan.</h3>
            <ul>
              {decisionBoundary.autonomous.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <article className="boundary-card boundary-ask">
            <p className="eyebrow">Ask / batas publik & scope</p>
            <h3>Berhenti dan tanya.</h3>
            <ul>
              {decisionBoundary.ask.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="section manual-living" aria-labelledby="living-title">
        <SectionHeading
          index="04"
          id="living-title"
          eyebrow="Living decisions / project-neutral"
          title="Keputusan hidup, skill yang pindah."
          note="Keputusan diperbarui di tempat; skill generik tidak mengekang repo/path lokal."
        />
        <div className="living-grid">
          <div className="living-panel">
            <p className="eyebrow">Decision log / terkini</p>
            <ul>
              {livingDecisions.map((item, index) => (
                <li key={item}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="muted">
              Sumber lengkap:{" "}
              <Link className="text-link" href="/journey">
                journey decision log →
              </Link>
            </p>
          </div>
          <div className="living-panel">
            <p className="eyebrow">Project-neutral / reusable</p>
            <ul>
              {projectNeutral.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Link
              className="text-link"
              href="https://github.com/aryasep-a/agent-playbook"
              rel="noreferrer"
              target="_blank"
            >
              agent-playbook v1.0.0 ↗
            </Link>
          </div>
        </div>

        <div className="audit-strip">
          <div>
            <p className="eyebrow">Parallel audit / checklist</p>
            <h3>Verifikasi harus terukur.</h3>
          </div>
          <ul>
            {auditChecks.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="muted">
            {agentPlaybook.skills} skill / {agentPlaybook.tests} tests /{" "}
            {agentPlaybook.version} ·{" "}
            <a href={agentPlaybook.href} rel="noreferrer" target="_blank">
              repo ↗
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
