# Design notes — Archive Console (A + C)

Situs ini memadukan dua arah yang dipilih:

- **A — Cold console / data desk:** grid kaku, warna dingin, nuansa workspace dan lokal index.
- **C — Archive catalog:** folio, index entry, metadata, label kepastian, dan motif dokumen.

The result is an **Archive Console**: a technical portfolio that reads like a searchable archive, not a marketing page. RAG is an optional content/interaction idea, not a fake chatbot.

## Visual system

| Token | Value | Use |
| --- | --- | --- |
| `--paper` | `#E9EDE8` | Page background |
| `--paper-2` | `#DFE4DE` | Alternate section / private note |
| `--ink` | `#10161A` | Primary text / dark sections |
| `--muted` | `#5C666D` | Metadata, secondary text |
| `--accent` | `#2E5BFF` | Primary interactive color / folio |
| `--accent-soft` | `#7D9BFF` | Console labels / hover |
| `--red` | `#D4553D` | Reserved for archive/stop contexts |
| `--green` | `#1E5B45` | Verified / active |
| `--amber` | `#8A5A00` | Estimated / freeze |

Typography:

- **Archivo** (variable sans) for display and body.
- **IBM Plex Mono** for labels, folios, metadata, and the local query console.
- No decorative serif; the archive feeling comes from grid, rules, labels, and numbered entries.

### Catalog motifs

- `01`–`04` folios on projects and index entries.
- `DOC`, `INDEX`, `SOURCE`, `VERIFIED` labels.
- Hairline rules and corner-like blocks instead of heavy cards.
- Status stamps (`Aktif`, `Freeze`, `Archived`, `Privat`) with a small dot.
- A dark query console inside a light archive page: high contrast, but still one accent color.

## Information architecture

Home is a long-form scroll with a sticky-capable header and an interactive index:

1. **Hero / query desk** — short position, two CTAs, and a local query console with quick prompts.
2. **Index strip** — four project folios (`01`–`04`) linking to case studies.
3. **About / principles** — four operating principles.
4. **Work** — filtered project ledger; `/work` adds full filtering and a confidence key.
5. **Journey** — 2026 timeline, six public stuck notes, and a decision log.
6. **System** — agent operating principles, loop, boundaries, and the agent-playbook.
7. **Setup** — compute, platform, benchmark, and tooling.
8. **Contact** — email, socials, and project status.

Case studies use a document-style header: folio, visibility, status, year, scope, update, verdict, and a source link section. Private/archived cases state the boundary explicitly.

## Local query behavior

`src/components/query-evidence.tsx` is a client-side keyword search over a curated `EvidenceItem[]` array in `src/app/page.tsx`.

- No API, no database, no LLM.
- Matching is case-insensitive and searches title, type, text, confidence, and tags.
- Empty query shows the first four entries; a no-match state explains that it is not a chatbot.
- Results link to the relevant case study or section; the console never invents an answer.

This is intentionally a **retrieval index / evidence list**, not a RAG chat assistant. RAG can be a future content layer only when there is a real corpus, retrieval, citations, and a clear no-hallucination boundary.

## Interaction and motion

- Query filtering is instant and accessible: labeled input, live result region, keyboard-operable buttons and links.
- Hover states are restrained; the catalog strip and query console are the main interactive moments.
- No heavy scroll animation, WebGL, or autoplay media.
- `prefers-reduced-motion` disables marquee/transition animation through the existing global rule.

## Responsive

- Desktop: 12-column-style grid, 1240px container, 4-column catalog strip.
- Tablet: hero stacks; catalog strip becomes 2 columns.
- Phone: hero stacks, query console full width, catalog strip becomes 1 column; filters wrap; no horizontal overflow at 390px.
- Fixed/sticky elements are avoided where they would trap content; the header is sticky only.

## Accessibility and SEO

- Semantic landmarks: skip link, `header`, `main`, `footer`; one `h1` per page.
- Keyboard focus visible with the blue accent; query form has a real label and submit button.
- Static export with server-rendered content; query results are progressive enhancement.
- Metadata, canonical URL, Open Graph, Twitter card, sitemap, and robots are preserved.
- `og.png` is regenerated with the new palette/type; favicon is a simple blue index mark (no logo/avatar).
- Content stays in Indonesian with technical terms in English.

## Content constraints

- Every public metric must have a source or an explicit confidence label.
- `Kawi-200M` has no public links because its repo was deleted; the case study is a decision/audit record.
- `Jekoor` stays private: only the organization and tokenizer artifact are public; no internal audit scores or pipeline specifics.
- `arya-site` is archived and is not a design reference.
- The site does not claim a public RAG project, an LLM answer, or a live retrieval API.

## Files

- `src/app/globals.css` — design tokens and page styles.
- `src/components/query-evidence.tsx` — local keyword index.
- `src/content/projects.ts` — project metadata, metrics, confidence, links.
- `src/content/timeline.ts`, `system.ts`, `uses.ts` — journey, system, and setup data.
- `public/og.png`, `public/favicon.svg` — social preview and browser mark.