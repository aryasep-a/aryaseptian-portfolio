# Arya — Build Sheet

Portofolio pribadi **Arya Septian Anggara** (Arya): model bahasa kecil yang
dibangun dari nol, agent skills, catatan keputusan, dan evidence AI/ML. Situs
ini adalah **Blueprint/Build Sheet** — bukan kloning desain lama, bukan template,
dan bukan sekadar perubahan warna.

Situs menyajikan **12 proyek**, **9 field notes**, dan satu ruang kerja yang
jelas membedakan hal yang sudah diuji, yang diproyeksikan, dan yang sengaja
tidak dipublikasikan.

## Design

- **Konsep A — Blueprint / Build Sheet:** paper hangat, ink, biru
  `#1D4ED8`, dan merah `#D8442C` untuk status berhenti/arsip.
- Grid 12 kolom, garis 64px, crop marks, folio, dan metadata mono seperti
  lembar kerja teknis.
- **Bricolage Grotesque** untuk display, **IBM Plex Sans** untuk body, dan
  **IBM Plex Mono** untuk label/folio/angka.
- Motion ringan: reveal section saat masuk viewport, smooth scroll, dan state
  interaktif. `prefers-reduced-motion` mematikan animasi.
- Tidak ada foto/avatar/logo `AS`; identitas hanya nama, email, dan tautan
  sosial yang ada.

## Stack

- **Next.js 16.5.3** (App Router) + **React 19.3.1** + **TypeScript**
- **Static export** (`output: "export"`, `trailingSlash: true`) → `dist/`
- CSS murni, tanpa framework CSS; `next/font` untuk tiga font di atas
- Tanpa database, form, auth, runtime API, atau kunci privat/rahasia di repo

## Rute

| Rute | Isi |
| --- | --- |
| `/` | Hero, spotlight 3, ledger 12, preview journey, notes, manual/lab |
| `/work/` | Ledger 12 proyek + filter `all`, `spotlight`, `2020`–`2026` |
| `/work/[slug]/` | 12 case study, termasuk arsip/privat |
| `/journey/` | 5 entry timeline, 12 tautan proyek, 3 catatan, 5 decision log |
| `/notes/` | 9 field notes (01–09), label Publik/Privat |
| `/manual/` | 6 prinsip, 6 langkah loop, 2 batas, 2 living decisions |
| `/lab/` | 4 compute, 3 benchmark, 4 platform, 10 tooling |
| `/contact/` | Email, sosial, status proyek, plan kerja |
| `404` / `sitemap.xml` / `robots.txt` | Halaman tidak ditemukan, sitemap, dan aturan bot |

Data terpusat di `src/content/`: `projects.ts` (12 entri), `timeline.ts`, `derived.ts`, `stats.json`, `stats.ts`, `timeline.ts`,
`notes.ts` (9 entri), `system.ts`, `uses.ts`, `site.ts`, dan `public-artifacts.ts`.

## Isi & provenance

- **Kawi-100M** — aktif/freeze: 11,73B korpus, 5,24B trained, 10.000 steps,
  val loss 2,3052, dan hasil eval/instruct yang terdokumentasi. Repo publik,
  model/dataset HF, dan demo Space; dataset `kawi-corpus` dan tokenizer
  `kawi-tokenizer` publik dan di-link.
- **Kawi-200M** — arsip/dihapus: audit 5,2/10 dengan 27 temuan, 2B korpus,
  OOM, dan throughput 16.183,3 tok/s. Repo dihapus, tapi snapshot codingan
  v0.2.6 tersedia sebagai zip (tanpa weights/korpus penuh); halaman berisi
  keputusan, temuan, dan link zip.
- **agent-playbook** — aktif: repo publik, 60 skill, 30 test, CI.
- **jekoor-pipeline** — GitHub repo publik: repo pipeline + tokenizer; Corpus & tokens are public (in progress), pipeline experiments for Kaggle trials. Not a final release. Pipeline logic final (131 tests,
  ruff clean), repo MIT. Repo `Jekoor/Jekoor` (logic model) publik; full 2B
  training/SFT/eval belum dijalankan. Tanpa audit/benchmark internal.
- **Jekoor 80M** — repo `Jekoor/Jekoor` publik: pipeline 80M, data smoke 200k,
  uji CPU. Full 2B pretraining, SFT, dan eval belum dijalankan; target model
  repos/checkpoints belum ada. Tanpa weights/checkpoints atau korpus penuh.
- **portfolio-sites**, **musidol**, **roblox-tools**, **godot-go**,
  **web-exploration**, **bot-telegram**, dan **toko-online** — masing-masing
  status, batas, dan kesimpulan sesuai data; yang berhenti/diarsipkan ditandai
  eksplisit.

### Promosi publik Jekoor

Dataset publik setelah memenuhi kriteria dan lolos rilis. Klaster eksperimen: jekoor-pipeline, jekoor-corpus, jekoor-tokens, dan jekoor-50m saling terhubung sebagai bahan uji coba pipeline dan racikan Kaggle. Tidak berhubungan dengan Jekoor 80M. Publik, in progress, bukan rilis final. Promotion/quota/owner check masih perlu; promotion token publik terpisah. Rentang token awal (`0,10` <20B) adalah asumsi dan bisa diperbaiki nanti.

Metadata aktual belum diubah: pyproject/docs pipeline, tokenizer HF, dan dataset
tetap di nilai planning/evaluation-gate saat ini. Kalau 100B/100M adalah target
final, target docs pipeline `20–50B` masih perlu disamakan; itu item planning.

Label kepastian: **VERIFIED** (bukti publik/data terdokumentasi),
**ESTIMATED** (perkiraan dari data terukur), **PRIVATE** (sengaja tidak
dipublikasikan), dan **ARCHIVED** (proyek berhenti/dihapus).

Kawi-200M repo-nya dihapus; snapshot codingan v0.2.6 tersedia sebagai zip,
tanpa weights/korpus penuh. KawiLM
`kawi-corpus` dan `kawi-tokenizer` publik dan di-link. Repo jekoor-pipeline GitHub publik
+ tokenizer publik; Jekoor logic model publik, full 2B training not run; Corpus & tokens are public (in progress), pipeline experiments for Kaggle trials. Not a final release. `arya-site` (repo lama)
diarsipkan dan tidak dijadikan acuan desain.

## Build & develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # next build + salin out/ ke dist/
npm run lint
```

Output statis ada di `dist/` (serta `out/` saat build). Preview lokal:

```bash
npx --yes serve dist
```

## Deploy Vercel

Project `aryaseptian-portfolio` terhubung ke repo GitHub
`aryasep-a/aryaseptian-portfolio` dan branch `main`. Build command
`npm run build`, output directory `dist`. Push ke `main` memicu deploy
production.

Domain: `aryaseptian.my.id` (dan alias `aryaseptian-portfolio.vercel.app`).

## Quality checks

- `npm run build` menghasilkan 21 halaman HTML statis (termasuk 404/_not-found) plus `sitemap.xml`/`robots.txt`; `npm run lint` bersih. `npm run check:counts` memastikan ledger/notes/route pages konsisten dengan `projects.ts`/`notes.ts`.
- `ci.yml` lint/build/check-counts di PR; `sync-stats.yml` mingguan/manual membuat PR otomatis dan tetap lewat CI sebelum merge squash.
- `/work/` memfilter 12 → 3 (spotlight) → 6 (2026) → 1 (2020) → 12 (Semua).
- Mobile 390px, tablet 768px, desktop 1024px, dan 1440px: tanpa horizontal
  overflow di 19 rute konten.
- Reveal section berjalan saat masuk viewport dan mati pada
  `prefers-reduced-motion`.
- Copy email berfungsi, termasuk fallback `execCommand` ketika Clipboard API
  ditolak.
- Internal link, `og.png` 1200×630, `favicon.svg`, `sitemap.xml`, dan
  `robots.txt` ada/dicek.
- Proyek privat/arsip tidak menampilkan link mati atau data internal.

## Catatan keamanan

- Tidak ada API key/token di repo. Token Vercel/GitHub tidak disimpan di sini.
- Tidak ada form, analytics, atau kuki aplikasi.
- Repo lama `arya-site` diarsipkan; situs ini adalah edisi 2026.