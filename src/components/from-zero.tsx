"use client";

import { NeuralSeed } from "./neural-seed";

export function FromZero() {
  return (
    <section className="section seed-section" aria-labelledby="seed-title">
      <div className="seed-copy">
        <p className="kicker">00 / From zero</p>
        <h2 id="seed-title">Data jadi model, satu langkah pada satu waktu.</h2>
        <p className="seed-lede">
          Bukan dekorasi: setiap bagian mengikuti alur kerja nyata—korpus yang
          dikumpulkan, tokenizer yang dilatih, pretraining, lalu SFT. Sebagian
          proyek sudah berhenti atau masih arsip; itu bagian dari ceritanya.
        </p>
        <ol className="seed-steps">
          <li>
            <strong>Corpus</strong>
            <span>Kumpulan data teks yang diproses dan didedupkan.</span>
          </li>
          <li>
            <strong>Tokenizer</strong>
            <span>Vocabularium dan tokenisasi yang konsisten.</span>
          </li>
          <li>
            <strong>Pretraining</strong>
            <span>Pelatihan dari nol, dengan loss dan batasan yang dicatat.</span>
          </li>
          <li>
            <strong>SFT</strong>
            <span>Follow-up instruksi, sering eksperimen dan jujur soal hasilnya.</span>
          </li>
        </ol>
        <p className="seed-note">
          Interaksi: geser/putar untuk mengorbit; scratch/tahan untuk memperlambat
          gerakan. Pada perangkat kecil atau tanpa WebGL, fallback statis tetap
          terbaca.
        </p>
      </div>
      <div className="seed-visual">
        <NeuralSeed />
      </div>
      <p className="seed-caption">
        Arsip interaktif: 3D dimuat saat halaman dibuka; teks di atas tetap
        tersedia tanpa JavaScript.
      </p>
    </section>
  );
}