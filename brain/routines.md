# Routines

All times are UTC (Europe/London was UTC+0 when these were set, December 2026). Reports stay in the owner's Intercity Law Desk chat. Every public output follows `brain/positioning.md` and `content/routine-framing.md`.

## Daily: Instrument of the Day brief

- **When:** 07:00 every day.
- **What:** A short brief on a rotating instrument or a relevant UK business-law topic, with a site version (200–300 words) and a social version (≤280 characters).
- **Rules:** Verified news only; positioning line in quotes; short disclaimer; tools/instruments framing, never "solicitor" or "law firm"; no promised outcomes; Bills and consultations labelled as not law.
- **Output:** Add a newsfeed item (`type: brief`, `status: draft`) using the path conventions in the root `README.md`. Do not publish until a human approves the draft.

## Weekly: SEO health check

- **When:** Mondays at 08:00.
- **What:** A health check covering:
  - blocker status (redirect, `noindex`, visitor-check screen, live robots/sitemap)
  - on-page title/meta and schema checks against `site/homepage-meta.html` and `site/schema.json`
  - observed rankings for the tool keywords in `content/keywords.md` (for example late payment interest calculator UK, letter before action template, director duties checklist, NDA template UK, commercial contract tools, AI business law instruments)
  - 3–5 concrete suggestions for content, tags or technical fixes
- **Output:** Add a newsfeed item (`type: seo-check`, `status: draft`) when there is something to record, and propose tag or content updates rather than editing the live site unasked.

## Ongoing: UK business law trend watch

- **When:** Tuesdays and Fridays at 09:00.
- **Topics:** English law strategy (Ministry of Justice five-year plan launched 1 December 2026), AI in law, commercial lease reform (consultation, not enacted), PE/shareholder activism, Employment Rights Act 2025, the Commercial Payments Bill, and director duties.
- **Output:** Message the owner and add a newsfeed item (`type: trend`, `status: draft`) **only when something is new**. Propose tag/toggle or content refreshes; do not present a Bill or consultation as law.

## Newsfeed housekeeping

After writing any of the above, follow the path conventions in `README.md`: new markdown file, update `newsfeed/feed.json` (newest first, skip superseded items), update `newsfeed/index.md`, commit on `intercity-law-desk` or a fresh branch, and open a pull request. Never push to `main`.
