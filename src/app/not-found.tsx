import Link from "next/link";

export const metadata = {
  title: "Rute tidak ditemukan",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="not-found">
      <p className="kicker">404 / route not found</p>
      <h1>
        Halaman <em>tidak ditemukan.</em>
      </h1>
      <p className="hero-lede">
        Rute ini tidak ada. Record tetap di ledger: 12 project, 2020–2026, 9 catatan.
        Coba kembali ke halaman utama atau ledger.
      </p>
      <div className="hero-actions">
        <Link className="button" href="/">
          Ke beranda
        </Link>
        <Link className="button button-ghost" href="/work">
          Ledger 11
        </Link>
      </div>
    </section>
  );
}