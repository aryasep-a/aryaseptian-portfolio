"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(window.scrollY > 8);
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const closeMenu = () => setOpen(false);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className={scrolled ? "site-header is-scrolled" : "site-header"}>
      <div className="header-inner">
        <Link
          href="/"
          className="brand"
          aria-label="Arya — Beranda"
          onClick={closeMenu}
        >
          <span className="brand-mark" aria-hidden="true">
            /
          </span>
          <span className="brand-text">
            Arya<em>build sheet</em>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Navigasi utama">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={isActive(item.href) ? "is-active" : undefined}
              aria-current={isActive(item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-meta" aria-hidden="true">
          <span>2020–2026</span>
          <span>{site.edition}</span>
        </div>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span>{open ? "Tutup" : "Menu"}</span>
          <span className="menu-lines" aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
      </div>

      <div
        className="header-progress"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />

      {open ? (
        <div id="mobile-nav" className="mobile-nav">
          <nav aria-label="Navigasi mobile">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                <span>{item.label}</span>
                <span className="mobile-nav-index">
                  {String(nav.indexOf(item) + 1).padStart(2, "0")}
                </span>
              </Link>
            ))}
          </nav>
          <div className="mobile-nav-meta">
            <span>{site.role}</span>
            <span>{site.location}</span>
          </div>
        </div>
      ) : null}
    </header>
  );
}