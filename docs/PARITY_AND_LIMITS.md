# DocCurrent — parity & limits

An honest account of what this local-first app does compared with hosted
commercial platforms in the same category, and what it deliberately does not do.
No third-party branding, code, or assets are used; the interface and data model
are original.

## What you get (parity where it matters locally)

- **Version awareness** — every page shows its version, a *latest* badge or an explicit “→ x.y available” warning, and a version switcher per library.
- **Freshness scoring** — fresh / aging / stale classification from last-updated date, plus a trust score blending recency and version currency.
- **Relevance-ranked search** — title, library, topic and body weighting with latest/fresh boosts and highlighted matches.
- **Filters** — library, language, freshness, latest-only, bookmarked-only.
- **Snippet copy** in one click (or `c`), bookmarks (`b`), “mark reviewed today” to reset freshness after verification.
- **Add your own pages**, import / export JSON, live statistics, keyboard shortcuts (`/ n j k b c ?`), responsive and accessible.

## What hosted platforms add that this does not

- Multi-user accounts, roles, and shared real-time state.
- Server-side ingestion / crawling / transport at scale.
- Alerting, integrations (chat, issue trackers, CI), and long-term retention.
- Guaranteed availability, backups, and support.

## Known limits of this app

Curated/local corpus only (no live crawling of documentation sites), keyword ranking rather than embeddings, single-browser storage, trust score is a heuristic.

Browser storage quotas apply (typically ≥5 MB per origin — export regularly
for large datasets). Clearing site data deletes the workspace; the JSON export
is your backup.

## When to choose what

Choose **DocCurrent** for personal use, prototyping, teaching, offline work,
privacy-sensitive data, or evaluating workflows before committing to a hosted
platform. Choose a hosted platform when a team needs shared, always-on,
integrated infrastructure.

## Pro pack additions

- AI Context Pack (latest-only, cited `[lib@version]`, token-budgeted), `llms.txt` generator, freshness audit with corpus health score, per-library version diff, verifiable citation copy.
- Still local: no live crawling, keyword ranking instead of embeddings, token counts are ~4-chars/token estimates, and freshness depends on pages you import/review.

## Engine additions (manifest audit & Markdown)

- Real semver engine (`^`, `~`, comparisons, `||`, prereleases) auditing a pasted `package.json` against stored docs; Markdown/frontmatter import; duplicate detection; BM25-style field-weighted search; latest-version computed by semver.
- Still local: the corpus is what you import/curate — DocCurrent does not crawl documentation sites or registries, so "latest" means latest *stored/declared*, and ranking is lexical (BM25), not embeddings.
