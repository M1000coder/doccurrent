# DocCurrent

![DocCurrent hero](assets/hero.svg)

> **Version-aware documentation search** — know instantly whether the page you are reading is the latest version, how fresh it is, and hand your AI assistant a cited, version-pinned context pack instead of stale docs.

**100% free (MIT), local-first, zero dependencies.** One standalone `index.html`.

## Why DocCurrent

The number-one complaint about AI coding assistants is outdated APIs: the model confidently uses last year's signature. Hosted doc services fix that with crawling infrastructure. DocCurrent fixes it locally: every page carries its version, freshness and trust score, outdated pages warn loudly, and the Context Pack builder exports only latest-version, cited pages inside a token budget.

## Features

### Core
- **Version awareness** — every page shows its version, a *latest* badge or an explicit “→ x.y available” warning, and a per-library version switcher.
- **Freshness scoring** — fresh / aging / stale from last-updated date, plus a trust score blending recency and version currency.
- **Relevance-ranked search** — title, library, topic and body weighting with latest/fresh boosts and highlighted matches.
- **Filters** — library, language, freshness, latest-only, bookmarked-only.
- **Snippet copy** in one click (`c`), bookmarks (`b`), “mark reviewed today” to reset freshness after verification.

### Pro pack (new)
- **🧭 AI Context Pack** — build a Markdown pack of latest-version pages (optionally bookmarked only), each cited as `[lib@version]` with update date and trust, packed inside a token budget you set (estimated at ~4 chars/token), highest-trust first. Copy or download.
- **`llms.txt` generator** — a machine-readable index of your latest-version pages for AI crawlers and agents.
- **Freshness audit** — every stale, outdated-version, low-trust or snippet-less page listed, with a corpus health score.
- **Version diff** — compare stored versions of a library: titles/snippets added and removed between versions.
- **Citation copy** — a verifiable one-line citation for the selected page, with an explicit warning when it is not the latest version.

### Manifest audit, Markdown import & BM25 search (new)
- **`package.json` audit** — paste a manifest and every dependency (incl. dev/peer, scoped names) is checked against your stored docs with a real semver engine: `^`, `~`, `>=`, `||`, `0.x` caret rules and prereleases. Verdict per dependency: covered, docs outside your range, or no docs stored.
- **Markdown import** — paste or import `.md`/`.txt` pages; frontmatter (`lib`, `version`, `lang`, `topic`), first heading and first code fence are extracted automatically.
- **Duplicate detection** — exact duplicates and near-duplicates (Jaccard similarity over title+body) across the corpus.
- **BM25-style ranking** — search now weights term frequency and inverse document frequency per field (title > library > topic > body > code), and "latest" is computed by semver (19.0.0 > 9.0.0), not string order.
- **Hardened import** — normalised/whitelisted fields, clamped trust, escaped ids, storage-failure and clipboard fallbacks, 44px touch targets and a fixed mobile layout (no more 465px overflow at 390px).

## How to use

Search in plain words (“useTransition”, “css config”), filter to *Latest version only*, open a page, check the version banner, copy the snippet. Before asking an AI assistant, build a **Context Pack** and paste it in — the assistant now answers against pinned, current APIs and can cite them. Add your own internal libraries with **+ Add doc**.

## Keyboard shortcuts

`/` search · `n` add · `j`/`k` next/previous · `b` bookmark · `c` copy snippet · `?` help · `Esc` close.

## Quick start (60 seconds)

1. Clone or download this repository.
2. Open `index.html` in any modern browser — that is the whole install. No build step, no account, no server.
3. Optional: serve it (`npx serve .`) or enable GitHub Pages (`Settings → Pages → main / root`) to get a shareable URL.
4. Explore the seeded demo data, then **Import** your own JSON or start adding entries. **Export** any time for a full backup.

## Architecture

```
index.html                  the entire app: HTML + CSS + JS, zero dependencies
assets/hero.svg             original hero artwork (vector, 1600×900) — also used as social preview
assets/logo.svg  original logo (vector)
docs/PARITY_AND_LIMITS.md   honest parity table and limits
tests/test.mjs              zero-dependency Node test suite
LICENSE                     MIT
```

- **State** lives in one namespaced `localStorage` key; every render persists it, so a refresh never loses work.
- **Security by design:** all user content is HTML-escaped before rendering (no stored XSS), no `eval`, no network requests, no analytics, no cookies. Works fully offline once loaded.
- **Accessibility:** skip link, visible focus rings, ARIA live regions, `prefers-reduced-motion`, full keyboard operation (press `?` in the app).
- **Responsive:** single-column layout under 860 px, touch-friendly targets.

## Tests

```bash
node tests/test.mjs
```

The suite validates repository structure, PNG assets (signature + dimensions), required features, inline-JS syntax, README completeness, scans for personal data/secrets/third-party branding (must be zero), and unit-tests the engine code extracted from the shipped `index.html` itself.

## Data & privacy

Everything stays in your browser. Export downloads a complete JSON backup; Import restores it (or a compatible array). Clearing site data deletes the workspace — the export is your backup. Browser storage quotas apply (typically ≥5 MB per origin).

## License

[MIT](LICENSE) — free for personal and commercial use. All artwork, code and copy in this repository are original.

## Honest limits

Curated/local corpus only — no live crawling of documentation sites, so freshness is only as good as the pages you import or review. Ranking is keyword-based, not embeddings; the trust score and token estimate are heuristics; storage is single-browser. Full breakdown: [docs/PARITY_AND_LIMITS.md](docs/PARITY_AND_LIMITS.md).
