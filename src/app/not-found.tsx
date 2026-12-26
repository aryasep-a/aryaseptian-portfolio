import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Halaman tidak ditemukan",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="section section--page not-found">
      <div className="wrap">
        <p className="eyebrow">404</p>
        <h1>Halaman ini tidak ada.</h1>
        <p className="page-lede">
          Mungkin alurnya berubah, atau tautan menuju halaman yang tidak di-arsip
          dengan benar. Kembali ke beranda atau lihat karya.
        </p>
        <div className="hero-cta">
          <Link href="/" className="button button--solid">
            Beranda
          </Link>
          <Link href="/work" className="button button--ghost">
            Lihat karya
          </Link>
        </div>
      </div>
    </section>
  );
}