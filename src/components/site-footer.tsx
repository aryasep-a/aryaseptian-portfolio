import Link from "next/link";
import { nav, orgs, socials, site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <p className="footer-wordmark">Arya</p>
            <p className="footer-note">
              LLM builder dari nol. Catatan keputusan, angka, dan batas — tanpa
              tempelan.
            </p>
            <p className="footer-edition">{site.edition} · {site.updated}</p>
          </div>

          <div className="footer-col">
            <p className="footer-label">Situs</p>
            <nav aria-label="Navigasi footer">
              {nav.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="footer-col">
            <p className="footer-label">Profil & organisasi</p>
            <div className="footer-links">
              {socials.map((item) => (
                <a key={item.href} href={item.href} target="_blank" rel="noreferrer">
                  {item.label} <span>{item.handle}</span>
                </a>
              ))}
              {orgs.map((item) => (
                <a key={item.href} href={item.href} target="_blank" rel="noreferrer">
                  {item.label} <span>org</span>
                </a>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <p className="footer-label">Colophon</p>
            <p className="footer-text">
              Next.js, static export, Archivo + IBM Plex Mono. Tanpa framework lintas halaman. Dibuat
              di Indonesia.
            </p>
            <p className="footer-text">
              Tidak ada form, analytics, atau kuki pihak ketiga.
            </p>
            <a
              className="footer-archive"
              href="https://github.com/aryasep-a/arya-site"
              target="_blank"
              rel="noreferrer"
            >
              Repo lama <span>arya-site</span> diarsipkan
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 {site.name}</p>
          <p>{site.edition} · bukti sebelum tempelan</p>
          <a href="#main">ke atas ↑</a>
        </div>
      </div>
    </footer>
  );
}