# Design notes — Build Sheet (Blueprint)

Situs ini adalah **Blueprint/Build Sheet**: portofolio teknis yang dibaca seperti
lembar kerja, bukan halaman marketing. Visualnya hangat dan kertas, tapi
sistemnya kaku: grid, folio, metadata, dan batas yang eksplisit.

## Visual system

| Token | Value | Use |
| --- | --- | --- |
| `--paper` | `#F2EBDD` | Background halaman |
| `--paper-2` | `#F8F2E7` | Area/ kartu terang |
| `--ink` | `#121210` | Teks utama dan section gelap |
| `--muted` | `#656157` | Metadata dan teks sekunder |
| `--blue` | `#1D4ED8` | Link, aksi, folio utama |
| `--blue-soft` | `#E6ECF8` | Latar blue lembut |
| `--red` | `#D8442C` | Berhenti/arsip/peringatan |
| `--red-soft` | `#F6E4DF` | Latar red lembut |
| `--line` | `rgba(18,18,16,0.18)` | Garis pengatur |
| `--line-strong` | `rgba(18,18,16,0.72)` | Garis batas |

Typografi:

- **Bricolage Grotesque** (variable, weights 400–800) untuk display dan heading.
- **IBM Plex Sans** (400–600) untuk body.
- **IBM Plex Mono** (400–500) untuk folio, label, angka, dan metadata.

Motif: grid 12 kolom dengan garis 64px, crop marks, folio `01`–`11`, label
status (`VERIFIED`, `ESTIMATED`, `PRIVATE`, `ARCHIVED`), dan dashed field notes.
Kartu berat dihindari; hierarki dibangun dari garis, ruang, dan angka.

## Information architecture

Beranda: hero + lima blok — spotlight 3, ledger 12 dengan filter, preview
journey, preview notes, dan blok manual/lab. Rute lain:

1. `/work/` — ledger 12 proyek; filter `all`, `spotlight`, dan tahun `2020`–`2026`.
2. `/work/[slug]/` — 12 case study dengan header folio, visibility, status, tahun,
   scope, update, verdict, dan daftar sumber. Proyek privat/arsip menulis batasnya.
3. `/journey/` — 5 entry timeline, 12 tautan proyek, 3 catatan, dan 5 decision log.
4. `/notes/` — 9 field notes; yang privat/ringkas tidak menampilkan detail internal.
5. `/manual/` — 6 prinsip, 6 langkah loop, 2 batas, dan 2 living decisions.
6. `/lab/` — 4 compute, 3 benchmark, 4 platform, dan 10 tooling.
7. `/contact/` — email, sosial, status proyek, dan plan kerja.

## Motion

- Reveal section saat masuk viewport dengan `IntersectionObserver`; animasi ringan
  0,6s dengan `translateY(18px)`.
- Smooth scroll dan state interaktif (filter, layer board, copy email, menu mobile).
- `prefers-reduced-motion: reduce` mematikan reveal, smooth scroll, dan durasi
  transisi/animation.
- Tidak ada WebGL, autoplay media, atau animasi berbasis waktu yang mengganggu
  pembacaan.

## Responsive

- Desktop 1440: grid 12 kolom, kontainer 1240px.
- Tablet 1024/768: hero dan grid berubah; filter tetap rapi.
- Phone 390: satu kolom untuk ledger/grid; nav mobile; tanpa horizontal overflow
  di 19 rute konten.
- Grid menggunakan `minmax(0, 1fr)` agar konten tidak memaksa lebar lebih besar.
- Sticky header hanya di atas; tidak ada elemen yang mengunci konten.

## Accessibility and SEO

- Semantic landmarks: skip link, `header`, `main`, `footer`; satu `h1` per halaman.
- Fokus keyboard terlihat dengan blue; tombol/filter punya label dan state.
- Konten statis di-render server; interaksi progressive enhancement.
- Metadata, canonical, Open Graph, Twitter card, sitemap, dan robots.
- `og.png` 1200×630 dan `favicon.svg` sederhana (tanpa logo/avatar).
- Bahasa Indonesia dengan istilah teknis Inggris; klaim publik punya sumber atau
  label kepastian.

## Content constraints

- Setiap metrik publik harus punya sumber atau label kepercayaan.
- `Kawi-200M` repo dihapus; snapshot codingan v0.2.6 tersedia sebagai zip (tanpa weights/korpus penuh); halaman berisi keputusan/audit dan link zip.
- `Jekoor/jekoor-pipeline` publik di GitHub + tokenizer publik; `Jekoor/Jekoor`
  logic model publik tapi full 2B training not run; Klaster eksperimen:
  jekoor-pipeline, jekoor-corpus, jekoor-tokens, dan jekoor-50m saling
  terhubung sebagai bahan uji coba pipeline dan racikan Kaggle. Tidak
  berhubungan dengan Jekoor 80M. Publik, in progress, bukan rilis final.
  Tidak ada audit/benchmark internal.
- KawiLM `kawi-corpus` dan `kawi-tokenizer` publik dan di-link.
- `arya-site` diarsipkan dan bukan acuan desain.
- Tidak ada klaim proyek RAG publik, jawaban LLM, atau retrieval API live.

## Files

- `src/app/globals.css` — tokens, halaman, komponen, responsive, motion.
- `src/components/motion-reveal.tsx` — observer reveal section.
- `src/content/projects.ts` — 12 proyek, metrik, keyakinan, link.
- `src/content/timeline.ts`, `notes.ts`, `system.ts`, `uses.ts` — data.
- `public/og.png`, `public/favicon.svg` — social preview dan browser mark.