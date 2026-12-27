"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/content/site";
import { NavIcon } from "@/components/nav-icon";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    const update = () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      frameRef.current = requestAnimationFrame(() => {
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const nextScrolled = y > 8;
        setScrolled((previous) =>
          previous === nextScrolled ? previous : nextScrolled
        );
        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${
            max > 0 ? Math.min(1, y / max) : 0
          })`;
        }
        frameRef.current = null;
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  const closeMenu = () => setOpen(false);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className={scrolled ? "site-header is-scrolled" : "site-header"}>
      <div className="header-inner">
        <Link
          href="/"
          className="brand"
          aria-label="arya. — Beranda"
          onClick={closeMenu}
        >
          <span className="brand-text">
            arya<span className="brand-dot">.</span>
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
          aria-label={open ? "Tutup menu" : "Buka menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <NavIcon open={open} />
        </button>
      </div>

      <div
        className="header-progress"
        ref={progressRef}
        aria-hidden="true"
      />

      {open ? (
        <div id="mobile-nav" className="mobile-nav">
          <nav aria-label="Navigasi mobile">
            {nav.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className={isActive(item.href) ? "is-active" : undefined}
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                <span>{item.label}</span>
                <span className="mobile-nav-index">
                  {String(index + 1).padStart(2, "0")}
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