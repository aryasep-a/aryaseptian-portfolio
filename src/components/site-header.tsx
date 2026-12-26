import Link from "next/link";
import { nav } from "@/content/site";
import { MobileNavBoundary } from "./mobile-nav-boundary";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/" className="wordmark" aria-label="Arya — beranda">
          Arya
        </Link>
        <nav className="desktop-nav" aria-label="Navigasi utama">
          {nav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="header-aside">
          <span className="header-locale">ID / WIB</span>
          <MobileNavBoundary />
        </div>
      </div>
    </header>
  );
}