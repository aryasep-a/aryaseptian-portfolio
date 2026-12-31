import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  siDiscord,
  siGithub,
  siHuggingface,
  siInstagram,
  siReddit,
  siTelegram,
} from "simple-icons";
import type { SimpleIcon } from "simple-icons";
import { BrandIcon } from "@/components/brand-icon";
import { CopyEmail } from "@/components/copy-email";
import { SectionHeading } from "@/components/section-heading";
import { orgs, site, socials } from "@/content/site";
import { derived } from "@/content/derived";

const socialIcons: Record<string, SimpleIcon> = {
  GitHub: siGithub,
  "Hugging Face": siHuggingface,
  Reddit: siReddit,
  Telegram: siTelegram,
  Discord: siDiscord,
  Instagram: siInstagram,
};

export const metadata = {
  title: "Kontak",
  description:
    "Kontak Arya: email, GitHub, Hugging Face, Telegram, Discord, Reddit, dan Instagram; plus site plan dan batas publikasi.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero page-hero-contact">
        <div className="page-hero-copy">
          <p className="kicker">Kontak / route</p>
          <h1>
            Bicara, <em>jelas aja.</em>
          </h1>
          <p className="hero-lede">
            Email untuk hal formal; Telegram/Discord untuk chat cepat. Untuk
            proyek riset/open source atau chat, kirim konteks singkat. Tidak ada
            form backend; semua jalur ini langsung ke channel publik.
          </p>
          <div className="hero-actions">
            <Link className="button" href="/work">
              Lihat karya dulu
            </Link>
            <Link className="button button-ghost" href="/journey">
              Baca jejak
            </Link>
          </div>
        </div>
        <aside className="page-aside contact-aside" aria-label="Kontak utama">
          <p className="eyebrow">Email utama</p>
          <CopyEmail />
          <div className="aside-row">
            <span>Respons</span>
            <strong>Tidak ada SLA</strong>
          </div>
          <div className="aside-row">
            <span>Publikasi</span>
            <strong>jekoor-pipeline: repo GitHub publik</strong>
          </div>
          <p className="aside-note">
            Repo pipeline + tokenizer publik; Klaster eksperimen: jekoor-pipeline, jekoor-corpus, jekoor-tokens, dan jekoor-50m saling terhubung sebagai bahan uji coba pipeline dan racikan Kaggle. Tidak berhubungan dengan Jekoor 80M. Publik, in progress, bukan rilis final. Detail internal lain tidak saya umumkan lewat form/chat.
            Untuk kolaborasi riset, sebutkan konteks dan batasnya.
          </p>
        </aside>
      </section>

      <section className="section contact-channels" aria-labelledby="channels-title">
        <SectionHeading
          index="01"
          id="channels-title"
          eyebrow="Channels / semua jalur"
          title="Email + publik, tanpa form."
          note="Pilih jalur yang paling nyaman. Semua link dibuka di tab baru; tidak ada data form yang dikumpulkan."
        />
        <div className="channel-grid">
          <article className="channel-card channel-email">
            <p className="eyebrow">Email / formal</p>
            <h3>{site.email}</h3>
            <p>Untuk proposal, kolaborasi, atau hal yang perlu rekam.</p>
            <a href={`mailto:${site.email}`}>
              Kirim email <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </article>
          {socials.map((social) => (
            <article className="channel-card" key={social.href}>
              <p className="eyebrow">{social.group}</p>
              <h3>
                <BrandIcon icon={socialIcons[social.label]} label={social.label} />
                <a href={social.href} rel="noreferrer" target="_blank">
                  {social.label}
                </a>
              </h3>
              <p className="channel-handle">
                {social.label === "Reddit"
                  ? social.handle
                  : `@${social.handle}`}
              </p>
              <p>
                Buka channel <ArrowUpRight size={14} aria-hidden="true" />
              </p>
            </article>
          ))}
        </div>
        <div className="contact-orgs">
          <p className="eyebrow">Org / publik</p>
          <div>
            {orgs.map((org) => (
              <a key={org.href} href={org.href} rel="noreferrer" target="_blank">
                {org.label} ↗
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section contact-plan" aria-labelledby="plan-title">
        <SectionHeading
          index="02"
          id="plan-title"
          eyebrow="Site plan / route"
          title="Dari email ke artifact."
          note={`Tujuan paling cepat: baca ${derived.projects} karya / jejak; lalu kirim konteks kalau ada yang relevan.`}
        />
        <div className="plan-grid">
          <div className="plan-diagram" aria-hidden="true">
            <div className="plan-node plan-node-start">
              <span>00</span>
              Kontak
            </div>
            <div className="plan-line" />
            <div className="plan-node">
              <span>01</span>
              <div>
                <strong>Baca</strong>
                <span>/work / {derived.projects} project</span>
              </div>
            </div>
            <div className="plan-line" />
            <div className="plan-node">
              <span>02</span>
              <div>
                <strong>Pahami</strong>
                <span>/journey / 2020–2026</span>
              </div>
            </div>
            <div className="plan-line" />
            <div className="plan-node">
              <span>03</span>
              <div>
                <strong>Diskusikan</strong>
                <span>email / Telegram / Discord</span>
              </div>
            </div>
            <div className="plan-line" />
            <div className="plan-node plan-node-end">
              <span>04</span>
              Artefact / keputusan
            </div>
          </div>
          <div className="plan-list">
            <p className="eyebrow">Site map</p>
            <ul>
              <li><Link href="/work">Karya / {derived.projects} project</Link></li>
              <li><Link href="/journey">Jejak / 2020–2026</Link></li>
              <li><Link href="/notes">Catatan / {derived.notes} field notes</Link></li>
              <li><Link href="/manual">Manual / agent OS</Link></li>
              <li><Link href="/lab">Lab / compute</Link></li>
              <li><Link href="/work/kawi-100m">Kawi-100M</Link></li>
              <li><Link href="/work/kawi-200m">Kawi-200M</Link></li>
              <li><Link href="/work/agent-playbook">agent-playbook</Link></li>
              <li><Link href="/work/jekoor">jekoor-pipeline (GitHub public)</Link></li>
            </ul>
            <p className="muted">
              Tidak ada form; tidak ada data tambahan yang dikumpulkan. Kalau
              channel gagal, pakai email.
            </p>
          </div>
        </div>
      </section>

      <section className="section contact-archive" aria-labelledby="contact-archive-title">
        <SectionHeading
          index="03"
          id="contact-archive-title"
          eyebrow="Archive / batas"
          title="Yang tidak saya kutip."
          note="Repo dihapus tidak dipasang link mati; repo jekoor-pipeline GitHub publik, Jekoor logic model publik; full 2B training not run, Klaster eksperimen: jekoor-pipeline, jekoor-corpus, jekoor-tokens, dan jekoor-50m saling terhubung sebagai bahan uji coba pipeline dan racikan Kaggle. Tidak berhubungan dengan Jekoor 80M. Publik, in progress, bukan rilis final; klaim tanpa bukti tidak dipasang."
        />
        <div className="archive-grid">
          <article>
            <p className="eyebrow">Archive</p>
            <h3>arya-site / repo dihapus.</h3>
            <p>
              <code>arya-site</code> diarsipkan. Repo yang dihapus tidak punya
              link mati; halaman project memakai status “tidak ada link publik”.
            </p>
          </article>
          <article>
            <p className="eyebrow">Publik / batas</p>
            <h3>jekoor-pipeline: GitHub repo publik; full 2B training not run.</h3>
            <p>
              Repo jekoor-pipeline GitHub publik; Jekoor logic model publik, full
              2B training not run; Klaster eksperimen: jekoor-pipeline, jekoor-corpus,
              jekoor-tokens, dan jekoor-50m saling terhubung sebagai bahan uji coba
              pipeline dan racikan Kaggle. Tidak berhubungan dengan Jekoor 80M.
              Publik, in progress, bukan rilis final. Audit/
              benchmark/incident internal tidak dipublikasikan.
            </p>
          </article>
          <article>
            <p className="eyebrow">Evidence</p>
            <h3>Kesalahan/stop tetap tercatat.</h3>
            <p>
              Kawi-200M di-archive/dihapus setelah audit; catatan itu ada di
              ledger/field notes, bukan dihapus dari record.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
