import type { Metadata } from "next";
import Link from "next/link";
import { CopyEmail } from "@/components/copy-email";
import { orgs, site, socials } from "@/content/site";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Kontak",
  description:
    "Kontak Arya Septian Anggara: email langsung, GitHub, Hugging Face, Reddit, Telegram, Discord, dan Instagram.",
};

export default function ContactPage() {
  return (
    <section className="section section--page">
      <div className="wrap">
        <div className="page-head">
          <p className="eyebrow">Kontak</p>
          <h1>Mari bicara.</h1>
          <p className="page-lede">
            Untuk kolaborasi riset, proyek open source, atau chat. Email langsung
            terbuka; saya baca sendiri.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-main">
            <CopyEmail />
            <div className="contact-note">
              <p>
                Tidak ada form, analytics, atau kuki. Kalau mau menyapa, kirim
                email langsung — akan saya baca sendiri.
              </p>
            </div>
          </div>

          <div className="contact-side">
            <p className="eyebrow">Social & organisasi</p>
            <div className="social-list">
              {socials.map((social) => (
                <a href={social.href} target="_blank" rel="noreferrer" key={social.href}>
                  <span>{social.label}</span>
                  <strong>{social.handle}</strong>
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
              {orgs.map((org) => (
                <a href={org.href} target="_blank" rel="noreferrer" key={org.href}>
                  <span>Org HF</span>
                  <strong>{org.label}</strong>
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
            <p className="contact-small">
              KawiLM dan Jekoor adalah organisasi HF; akun pribadi saya adalah{" "}
              aryasptn-a.
            </p>
          </div>
        </div>

        <div className="contact-status">
          <p className="eyebrow">Yang sedang berjalan</p>
          <div className="status-list">
            {projects.slice(0, 3).map((project) => (
              <Link href={`/work/${project.slug}`} key={project.slug}>
                <span>{project.title}</span>
                <span className="stamp stamp--small">
                  <span className="stamp-dot" aria-hidden="true" />
                  {project.statusLabel}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}