import type { Metadata } from "next";
import Link from "next/link";
import { agentPlaybook, agentPrinciples, decisionBoundary, loop } from "@/content/system";
import { FlowDiagram } from "@/components/flow-diagram";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Sistem",
  description:
    "Cara Arya mengarahkan AI coding agent: cross-check, label kepastian, batas keputusan, living decisions, skill project-neutral, dan audit paralel.",
};

export default function SystemPage() {
  return (
    <section className="section section--page">
      <div className="wrap">
        <div className="page-head">
          <p className="eyebrow">Sistem / agent OS</p>
          <h1>Cara saya arahkan agent.</h1>
          <p className="page-lede">
            Agent bukan otak mutlak. Dia bekerja dengan cek silang, label
            kepastian, batas keputusan, dan catatan yang hidup. Ini sistem yang
            saya pakai ulang — dan lahir dari pengalaman stuck.
          </p>
        </div>

        <div className="principle-list principle-list--system">
          {agentPrinciples.map((principle) => (
            <article className="principle-row" key={principle.id}>
              <span className="principle-id">{principle.id}</span>
              <div>
                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
              </div>
              <p className="principle-practice">
                <strong>In practice:</strong> {principle.practice}
              </p>
            </article>
          ))}
        </div>

        <section className="case-section">
          <div className="wrap">
            <SectionHeading
              index="02"
              label="Loop"
              title="Intake → Verify → Decision → Act → Record."
              intro="Loop ini tidak berhenti di “selesai”. Catatan dan verifikasi membuat putaran berikutnya lebih jujur."
            />
            <FlowDiagram
              nodes={loop.map((item) => ({ label: item }))}
              caption="Loop kerja agent: intake, verifikasi, batas keputusan, eksekusi, catatan, dan pengulangan."
            />
          </div>
        </section>

        <section className="case-section">
          <div className="wrap">
            <SectionHeading
              index="03"
              label="Batas keputusan"
              title="Apa yang boleh diambil sendiri."
            />
            <div className="boundary-grid">
              <div className="boundary-box boundary-box--autonomous">
                <h3>Boleh otonom</h3>
                <ul>
                  {decisionBoundary.autonomous.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="boundary-box boundary-box--ask">
                <h3>Berhenti & tanya</h3>
                <ul>
                  {decisionBoundary.ask.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="case-section case-section--dark">
          <div className="wrap">
            <div className="playbook-card">
              <div>
                <p className="eyebrow">Referensi langsung</p>
                <h2>agent-playbook v1.0.0</h2>
                <p>
                  60 skill universal, 3 kategori, 30 test passed, dan CI aktif.
                  Ini sistem kerja yang dipakai, bukan kumpulan prompt.
                </p>
              </div>
              <div className="playbook-stats">
                <div><strong>60</strong><span>skill</span></div>
                <div><strong>3</strong><span>kategori</span></div>
                <div><strong>30</strong><span>test passed</span></div>
              </div>
              <Link
                className="button button--solid"
                href={agentPlaybook.href}
                target="_blank"
                rel="noreferrer"
              >
                Buka repo →
              </Link>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}