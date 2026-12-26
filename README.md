# Arya — Archive Console

Portofolio pribadi **Arya Septian Anggara** (Arya): model bahasa kecil yang
dibangun dari nol, catatan keputusan, dan sistem kerja untuk AI agent.

Situs ini didesain sebagai **Archive Console**: arah **A (cold console / data
desk)** dipadukan dengan **C (archive catalog)**. Grid kaku, warna dingin, folio
index, metadata kepastian, dan sebuah query console lokal. Bukan template, dan
bukan tiru konsep website lain. RAG hanya satu kemungkinan arah isi; situs ini
tidak mengklaim proyek RAG publik atau jawaban LLM.

## Design

- **A — Cold console / data desk:** graphite/ice blue, grid kaku, tata letak
  workspace, dan teks metadata mono.
- **C — Archive catalog:** folio `01`–`04`, index entry, label `DOC` /
  `INDEX` / `SOURCE`, dan stamp status.

Detail palet, tipografi, IA, perilaku query, aksesibilitas, dan batas konten
ada di [`docs/design.md`](docs/design.md).

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Static export** (`output: "export"`) → `dist/`, cocok untuk Vercel/CDN statis
- CSS murni (tanpa framework CSS) untuk tampilan terkendali
- `next/font` untuk **Archivo** dan **IBM Plex Mono**
- Tanpa database, form, auth, atau runtime API

## Struktur

```text
src/app/
  layout.tsx              metadata, fonts, header/footer, JSON-LD
  page.tsx                beranda: hero/query, index strip, prinsip, karya, jejak, sistem, setup, kontak
  work/page.tsx           index karya + filter publik/arsip/privat
  work/[slug]/page.tsx    case study Kawi-100M, Kawi-200M, agent-playbook, Jekoor
  journey/page.tsx        timeline 2026 + catatan stuck + decision log
  system/page.tsx         6 prinsip agent, loop, batas keputusan, agent-playbook
  uses/page.tsx           compute, platform, benchmark, tooling
  contact/page.tsx        email, social, status proyek
  sitemap.ts / robots.ts
src/content/              data terpusat: proyek, timeline, sistem, setup
src/components/           header, footer, ledger, filters, diagram, query console, copy email
docs/design.md            catatan desain dan batasan
public/                   favicon, og.png
```

## Query console (local index)

`src/components/query-evidence.tsx` mencari kurasi `EvidenceItem[]` di
beranda. Ini **keyword match di sisi klien**, bukan chatbot, RAG chat, atau API:

- Tanpa LLM, database, atau request network.
- Mencari judul, tipe, teks, confidence, dan tags.
- Query kosong menunjukkan empat entri pertama; hasil kosong menjelaskan bahwa
  ini bukan chatbot.
- Setiap hasil menautkan ke case study atau section yang relevan.

Ini sengaja disebut **local index / evidence list**, bukan RAG assistant. RAG
bisa jadi lapisan isi masa depan hanya ada dengan korpus, retrieval, sitasi,
dan batas no-hallucination yang jelas.

## Isi & provenance

| Project | Status | Bukti / catatan |
| --- | --- | --- |
| `Kawi-100M` | Aktif · Freeze | Repo publik, model/dataset/tokenizer HF, Space demo |
| `Kawi-200M` | Diarsipkan / dihapus | Audit 99/99 file, 5,2/10, 27 temuan; repo dihapus |
| `agent-playbook` | Aktif · v1.0.0 | Repo publik, 60 skill, pytest 30 passed, CI |
| `Jekoor` | Privat | Ladder 50M→100M→200M, DataTrove, tokenizer 32k publik; detail internal tidak dipublikasikan |

Label kepastian: **VERIFIED** (bukti publik/data terdokumentasi),
**ESTIMATED** (perkiraan dari data terukur), **PRIVATE** (disengaja tidak
dipublikasikan), **ARCHIVED** (proyek berhenti/dihapus).

Kawi-200M tidak punya link publik karena repo-nya dihapus; halaman case study
menuliskan keputusan dan temuan. Jekoor tidak menampilkan audit/benchmark
internal. `arya-site` (repo lama) diarsipkan dan tidak dijadikan acuan desain.

## Build & develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # next build + salin out/ ke dist/
npm run lint
```

Output statis ada di `dist/` (serta `out/` saat build). Untuk preview lokal:

```bash
npx --yes serve dist
```

## Deploy Vercel

Project `aryaseptian-portfolio` terhubung ke repo GitHub `aryasep-a/aryaseptian-portfolio`
dan branch `main`. Build command `npm run build`, output directory `dist`.
Push ke `main` memicu deploy production.

Domain: `aryaseptian.my.id` (dan alias `aryaseptian-portfolio.vercel.app`).

## Quality checks

- `npm run build` harus selesai dengan 14 route statis.
- Cek interaktivitas: query cepat, no-match, filter `/work`, mobile menu.
- Cek responsif di 390px dan 1440px: tanpa horizontal overflow.
- Cek jalur internal, `og.png`, favicon, dan halaman case study privat/arsip.

## Catatan keamanan

- Tidak ada API key/token di repo. Token Vercel/GitHub tidak disimpan di sini.
- Tidak ada form, analytics, atau kuki aplikasi.
- Repo lama `arya-site` diarsipkan; situs ini adalah edisi 2027.