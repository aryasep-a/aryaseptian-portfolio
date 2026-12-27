# Arya — Build Sheet

Portofolio pribadi **Arya Septian Anggara** (Arya): model bahasa kecil yang
dibangun dari nol, agent skills, catatan keputusan, dan evidence AI/ML. Situs
ini adalah **Blueprint/Build Sheet** — bukan kloning desain lama, bukan template,
dan bukan sekadar perubahan warna.

Situs menyajikan **11 proyek**, **9 field notes**, dan satu ruang kerja yang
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
- Tanpa database, form, auth, runtime API, atau kunci rapat di repo

## Rute

| Rute | Isi |
| --- | --- |
| `/` | Hero, spotlight 4, ledger 11, preview journey, notes, manual/lab |
| `/work/` | Ledger 11 proyek + filter `all`, `spotlight`, `2020`–`2026` |
| `/work/[slug]/` | 11 case study, termasuk arsip/privat |
| `/journey/` | 5 entry timeline, 11 tautan proyek, 3 catatan, 5 decision log |
| `/notes/` | 9 field notes (01–09), label Publik/Privat |
| `/manual/` | 6 prinsip, 6 langkah loop, 2 batas, 2 living decisions |
| `/lab/` | 4 compute, 3 benchmark, 4 platform, 10 tooling |
| `/contact/` | Email, sosial, status proyek, plan kerja |
| `404` / `sitemap.xml` / `robots.txt` | Halaman tidak ditemukan, sitemap, dan aturan bot |

Data terpusat di `src/content/`: `projects.ts` (11 entri), `timeline.ts`,
`notes.ts` (9 entri), `system.ts`, dan `uses.ts`.

## Isi & provenance

- **Kawi-100M** — aktif/freeze: 11,73B korpus, 5,24B trained, 10.000 steps,
  val loss 2.3052, dan hasil eval/ instruct yang terdokumentasi. Repo publik,
  model/dataset HF, dan demo Space; dataset `kawi-corpus` dan tokenizer
  `kawi-tokenizer` publik dan di-link.
- **Kawi-200M** — arsip/dihapus: audit 5,2/10 dengan 27 temuan, 2B korpus,
  OOM, dan throughput 16.183,3 tok/s. Tidak ada link publik karena repo
  dihapus; halaman berisi keputusan dan temuan.
- **agent-playbook** — aktif v1.0.0: repo publik, 60 skill, 30 test, CI.
- **Jekoor Pipeline** — publik: jekoor-pipeline + tokenizer v2; jekoor-corpus
  dan jekoor-tokens private sampai v1.0.0. Pipeline logic final (131 tests,
  ruff clean), repo MIT. Repo `Jekoor/Jekoor` (logic model) public but belum
  mulai. Tanpa audit/benchmark internal.
- **portfolio-sites**, **musidol**, **roblox-tools**, **godot-go**,
  **web-exploration**, **bot-telegram**, dan **toko-online** — masing-masing
  status, batas, dan kesimpulan sesuai data; yang berhenti/diarsipkan ditandai
  eksplisit.

### Jekoor versioning / public promotion

| Kategori | Version |
|---|---|
| Pipeline | `0.4.0-dev` |
| Tokenizer | `0.1.8-sample` |
| Tokens | `0.1.0` <20B; `0.2.0` 20B; `0.3.0` 30B; … `1.0.0` 100B |
| Corpus | `0.1.0` 10M docs; `0.2.0` 20M; … `1.0.0` 100M docs |

Dataset langsung public setelah kriteria terpenuhi dan lolos 0.1.0. Di 10M docs,
public corpus hanya `0.1.0-dev` — bukan `0.1.0` — karena quota private HF 100GB.
Mapping private tetap `0.1.0`; public promotion/quota/owner check tetap perlu.
Token public promotion masih terpisah. `0.1.0 <20B` adalah starting range asumsi;
kalau titik nanti beda, koreksi.

Actual metadata belum diubah: pipeline pyproject `0.4.0` / docs `0.4.0-dev`,
tokenizer HF `v2.0.0`, datasets `pre-1.0.0` — itu planning/evaluation gate.
Kalau 100B/100M final target, pipeline docs target `20–50B` masih perlu
disamakan; itu planning item.

Label kepastian: **VERIFIED** (bukti publik/data terdokumentasi),
**ESTIMATED** (perkiraan dari data terukur), **PRIVATE** (sengaja tidak
dipublikasikan), dan **ARCHIVED** (proyek berhenti/dihapus).

Kawi-200M tidak punya link publik karena repo-nya dihapus. KawiLM
`kawi-corpus` dan `kawi-tokenizer` publik dan di-link. jekoor-pipeline + tokenizer
publik; Jekoor logic model public but belum mulai; corpus/tokens-nya private
sampai v1.0.0. `arya-site` (repo lama)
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

- `npm run build` menghasilkan 22 halaman statis; `npm run lint` bersih.
- `/work/` memfilter 11 → 4 (Spotlight 4) → 6 (2026) → 1 (2020) → 11 (Semua).
- Mobile 390px, tablet 768px, desktop 1024px, dan 1440px: tanpa horizontal
  overflow di 18 rute konten.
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
- Repo lama `arya-site` diarsipkan; situs ini adalah edisi 2027.