# Project memory

## Product intent & audience

- **Project:** GTA 6 fan guide / content website (SEO-driven, search-query-based page topics).
- **Audience:** Players searching for GTA 6 info (maps, vehicles, guides, cheats, comparisons, etc.).
- **Content stance:** Only officially confirmed info from Rockstar trailers/screenshots and GTA Wiki cross-checks; no fabricated stats, no leaked names presented as official; estimates clearly labeled.
- **Remaining sections to build/upgrade:** Guides, Cheats, Animals, Businesses, Streamers, Comparisons, Technical, Updates, Articles, FAQ.

## Brand personality & voice

- Informative, transparent about sources and certainty.
- Fan-oriented but avoids rumor-as-fact; notes when Rockstar hasn't officially confirmed something (e.g., map size, full vehicle list).

## Visual design & UX direction

- Content-heavy, multi-page guide/wiki structure with section landing pages and sub-pages.
- Image-rich layouts; cover art per page/section.
- Tables for structured comparisons (e.g., car classes).
- Source citations present on pages.
- Responsive expected; prefer clean, production-quality layouts per `.bolt/prompt` design intent.

## Decisions, constraints & rationale

- **Stack:** Vite + React, Tailwind, Lucide React icons, `@/` path alias to `src/` (per `.bolt/prompt`).
- **Data model:** Database-backed content with upsert pattern; rows have `published` status and image fields.
- **Images:** Fetched/verified via curl (HTTP 200); stored with content rather than hotlinked.
- **Sources:** Rockstar official + GTA Wiki; cross-checked before publishing.
- **Completed DB work:** Vehicles = 5/5 published with images; Locations = 6/6 published with images.
- **Build verification:** Run after changes; build passes as of last turn.

## Open questions & assumptions

- Assumed remaining sections follow same pattern: search-query-derived topics, DB rows with images, source citations, build check.
- Open: whether user wants CMS admin UI or will continue seeding via DB/scripts.
- Open: exact site branding/theme (colors, logo) not yet specified beyond general design intent in `.bolt/prompt`.
- Open: whether image sourcing should remain manual curl verification or be automated.