# Arya — LLM builder from zero

Portofolio pribadi **Arya Septian Anggara** (Arya): model bahasa kecil yang
dibangun dari nol, catatan keputusan, dan sistem kerja untuk AI agent.

Situs ini diuji sebagai portofolio 2027: editorial, bukan template. Bahasa
utama Bahasa Indonesia, dengan istilah teknis Inggris sewajarnya.

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Static export** (`output: "export"`) → `dist/`, cocok untuk Vercel/CDN statis
- CSS murni (tanpa framework CSS) untuk tampilan editorial yang terkendali
- `next/font` untuk Instrument Serif / Instrument Sans / JetBrains Mono
- Tanpa database, form, auth, atau runtime API

## Struktur

```text
src/app/
  layout.tsx              metadata, fonts, header/footer, JSON-LD
  page.tsx                beranda: hero, prinsip, karya, jejak, sistem, setup, kontak
  work/page.tsx           index karya + filter publik/arsip/privat
  work/[slug]/page.tsx    case study Kawi-100M, Kawi-200M, agent-playbook, Jekoor
  journey/page.tsx        timeline 2026 + catatan stuck + decision log
  system/page.tsx         6 prinsip agent, loop, batas keputusan, agent-playbook
  uses/page.tsx           compute, platform, benchmark, tooling
  contact/page.tsx        email, social, status proyek
  sitemap.ts / robots.ts
src/content/              data terpusat: proyek, timeline, sistem, setup
src/components/           header, footer, ledger, filters, diagram, copy email
public/                   favicon, og.png
```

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

## Catatan keamanan

- Tidak ada API key/token di repo. Token Vercel/GitHub tidak disimpan di sini.
- Tidak ada form, analytics, atau kuki aplikasi.
- Repo lama `arya-site` diarsipkan; situs ini adalah edisi 2027.