# aryaseptian-portfolio

Portofolio statis **Arya Septian Anggara** — satu halaman dengan perkenalan, tentang, dua proyek, cara kerja, keahlian, dan kontak.

- **Stack:** HTML + CSS + JavaScript vanilla. Tanpa framework, tanpa dependensi npm.
- **Build:** `npm run build` memvalidasi aset lokal, memeriksa sintaks `script.js`, lalu menyalin `public/` ke `dist/`.
- **Dev:** `npm run dev` → `http://localhost:4173`
- **Deploy:** Vercel. `vercel.json` memakai `npm run build` dan output `dist/`.

## Struktur

```
public/
  index.html      semua konten dan struktur halaman
  styles.css      tema, grid, responsif, animasi
  script.js       menu mobile, reveal on scroll, salin email, tahun
  favicon.svg     monogram AS
  robots.txt
scripts/
  build.mjs       validasi aset + build ke dist/
  serve.mjs       server statis sederhana untuk pengembangan
vercel.json
```

## Konten dan sumber

Angka yang muncul di halaman tidak dikarang; semuanya diambil dari repo publik:

| Data | Sumber |
|---|---|
| 100M params, 5,24B training tokens, 10.000 steps, val loss 2,3052 | `aryasep-a/Kawi-100M` README |
| 28.598 pasangan SFT, empat iterasi | `aryasep-a/Kawi-100M` README |
| 60 skill, 3 kategori, v1.0.0 | `aryasep-a/agent-playbook` README |
| Email dan tautan sosial | kontak di situs sebelumnya (`arya-site`) |

Tidak ada klaim pengalaman kerja, jabatan, atau proyek yang tidak bisa diverifikasi. Foto/avatar belum diunggah; halaman ini memakai monogram typographic.

## Lokal

```bash
npm run dev
```

Build:

```bash
npm run build
```

Output statis ada di `dist/`. Build gagal kalau ada aset lokal yang tidak ditemukan atau `script.js` tidak bisa diparse.