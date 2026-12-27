import Link from "next/link";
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
import { orgs, site, socials } from "@/content/site";

const socialIcons: Record<string, SimpleIcon> = {
  GitHub: siGithub,
  "Hugging Face": siHuggingface,
  Reddit: siReddit,
  Telegram: siTelegram,
  Discord: siDiscord,
  Instagram: siInstagram,
};

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <p className="footer-kicker">Arya / record 2026</p>
          <p className="footer-copy">
            Saya tidak menempelkan klaim tanpa bukti. Yang terlihat adalah kode,
            angka, batas, dan keputusan — termasuk yang berhenti.
          </p>
          <p className="footer-email">
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>

        <nav className="footer-nav" aria-label="Navigasi footer">
          <p className="footer-label">Navigasi</p>
          <Link href="/work">Karya / 11</Link>
          <Link href="/journey">Jejak / 2020–2026</Link>
          <Link href="/notes">Catatan / 9</Link>
          <Link href="/manual">Manual / agent</Link>
          <Link href="/lab">Lab / compute</Link>
          <Link href="/contact">Kontak</Link>
        </nav>

        <div className="footer-links">
          <p className="footer-label">Publik & org</p>
          <div className="footer-small-links">
            {socials.map((social) => (
              <a key={social.href} href={social.href} rel="noreferrer" target="_blank">
                <BrandIcon icon={socialIcons[social.label]} label={social.label} />
                {social.label}
              </a>
            ))}
          </div>
          <div className="footer-small-links">
            {orgs.map((org) => (
              <a key={org.href} href={org.href} rel="noreferrer" target="_blank">
                {org.label}
              </a>
            ))}
          </div>
        </div>

        <div className="footer-colophon">
          <p className="footer-label">Catatan archive</p>
          <p>
            <code>arya-site</code> diarsipkan.{" "}
            <code>aryaseptian-portfolio</code> aktif. Repo yang dihapus tidak
            dipasang link mati di halaman project.
          </p>
          <p className="footer-edition">
            {site.updated} · {site.edition}
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date(site.updated).getFullYear()} {site.name}</span>
        <span>Blueprint / 12 kolom / satu record</span>
        <a href="#top">↑ ke atas</a>
      </div>
    </footer>
  );
}