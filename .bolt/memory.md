# Project memory

## Product intent & audience

- **Project:** GTA 6 fan guide / content website (SEO-driven, search-query-based page topics).
- **Audience:** Players searching for GTA 6 info (maps, vehicles, guides, cheats, comparisons, etc.).
- **Content stance:** Only officially confirmed info from Rockstar trailers/screenshots and GTA Wiki cross-checks; no fabricated stats; leaks never presented as official; estimates clearly labeled. Post-launch researched facts (91 story missions, six-star wanted level, gated cheats) now used for Guides/Cheats.
- **Completed sections:** Vehicles, Locations, Guides, Cheats. **Remaining:** Animals, Businesses, Streamers, Comparisons, Technical, Updates, Articles, FAQ.
- User expects blog/SEO-oriented writing (rich content + images per page); references "blog", "seo", "seo-geo" skills for content work.

## Brand personality & voice

- Informative, transparent about sources and certainty; cites sources (IGN, GamesRadar+, PC Gamer, G2A, Rockstar) on pages.
- Honestly labels disagreements between sources (e.g., differing D-pad inputs) instead of picking one silently.
- Fan-oriented but avoids rumor-as-fact.

## Visual design & UX direction

- Content-heavy, multi-page guide/wiki structure with section landing pages and sub-pages; cover image per entry.
- Tables for structured data (cheat codes, unlock challenges, comparisons).
- Responsive, production-quality layouts per `.bolt/prompt` design intent.

## Decisions, constraints & rationale

- **Stack:** Vite + React, Tailwind, Lucide React icons, `@/` alias to `src/` (per `.bolt/prompt`).
- **Data model:** DB-backed content with upsert pattern; rows have `published` status and image fields. Cheats = 3 pages published; Guides = 5 pages published, all with images.
- **Images:** Verified via curl (HTTP 200), sourced from Rockstar official site; fixed a legacy entry (`gta-6-gameplay-mechanics`) missing an image via UPDATE seed + DB.
- **Pipeline:** Generate SQL rows → Python parser extracts rows → compact upserts → verify counts → build check. Note: UPDATE WHERE-clause conditionals can silently skip image updates; use unconditional updates when fixing.
- **Build:** Passes as of last turn.

## Open questions & assumptions

- Assumed remaining sections follow the same pattern: search-query-derived topics, DB rows with images, source citations, build check.
- Open: whether user wants CMS admin UI or will continue seeding via DB/scripts.
- Open: exact site branding/theme (colors, logo) not yet specified beyond `.bolt/prompt` design intent.
- Open: whether image sourcing should remain manual curl verification or be automated.
- Assumed blog/SEO skill rules are satisfied via existing page patterns (skills not registered in session); confirm if user wants a distinct SEO structure (metadata, schema, etc.).