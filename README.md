# Intercity Law Desk

This repository holds the **intercitylaw.com** site (Gerber Enterprises) and the Intercity Law Desk pack: positioning, SEO drafts, instrument outlines, and the Intercity newsfeed that automated desk runs keep updated.

The live preview host is `fern-tulip-finch-bird.grok.me`. These desk files are drafts on the `intercity-law-desk` branch until they are reviewed and merged. Do not push desk updates to `main`.

## Positioning

> A great lawyer is priceless and a good one is just expensive.

Intercity Law is an unregulated platform of UK business tools and instruments. It is inspired by, and modelled on, recognised best practice of elite international performing solicitors. That is inspiration only. There is no affiliation with, endorsement by, or use of the work of any particular firm.

Intercity Law is **not** a law firm, is **not** a solicitor, and is **not** regulated by the SRA or any other legal services regulator. Nothing on the site is legal advice. Use of the site does not create a solicitor-client relationship. Liability is excluded or limited only to the extent the law allows (see `content/disclaimer.md`; do not use an absolute "no responsibility" line).

The conversion hook is the free £0 opening. The tools are FormuLaw, The Grove, Lawyer in Pocket, and the instruments Late Payment Desk, Letter Before Action, Mutual NDA, Director Duties, Term Sheet Desk, Share Option Sketch, Settlement Range and Witness Note.

Full facts: `brain/positioning.md`. Routine schedule: `brain/routines.md`.

## Folder map

| Path | What it is |
| --- | --- |
| `brain/positioning.md` | Canonical facts, rules, technical blockers and compliance flags |
| `brain/routines.md` | Daily brief, weekly SEO check, and twice-weekly trend watch |
| `site/` | Draft `robots.txt`, `sitemap.xml`, JSON-LD schema and homepage meta. These are **not** live. Copy into `public/` only after the noindex, redirect and visitor-check blockers are fixed. |
| `content/` | Disclaimer, keywords, tags/toggles, instrument outlines, routine framing |
| `audit/audit-findings.md` | Prioritised audit of intercitylaw.com as of 5 December 2026 |
| `newsfeed/` | The Intercity newsfeed (markdown items, `index.md`, `feed.json`) |
| `src/`, `public/`, `server/` | The existing site application. Desk work should not overwrite these unless a reviewed change is intended. |

Raw crawls and pre-repositioning drafts from the desk workspace (`raw/`, `v1/`) are not in this repository.

## How the newsfeed works

The newsfeed is the append-only record of Instrument of the Day briefs, SEO health checks and trend notes. Future automated runs add items here; they do not rewrite history. Superseded items stay on disk with `status: superseded` and are left out of `feed.json`.

Every item must:

- include the short disclaimer from `content/disclaimer.md`
- never describe Intercity Law as a law firm or as solicitors
- use tool/instrument language, not legal-advice language
- be marked `status: draft` until a human approves publication

### Path conventions for adding an item

1. Create `newsfeed/YYYY-MM-DD-slug.md` (UTC date, lowercase hyphenated slug). Example: `newsfeed/2026-12-05-late-payment-desk.md`.
2. Start the file with this YAML front matter:

```yaml
---
title: "Instrument of the Day: Late Payment Desk"
date: 2026-12-05
type: brief          # brief | trend | seo-check
tags:
  - late-payment
  - instrument-of-the-day
summary: "One or two sentences for the index and JSON Feed."
status: draft        # draft | published | superseded
---
```

3. Write the site version and, for briefs, the social version in the body. End with the short disclaimer.
4. Update `newsfeed/feed.json` (JSON Feed 1.1): insert a new object at the **start** of the `items` array (newest first). Use the same `title`, `summary`, `date_published` (ISO-8601, Europe/London / UTC), `tags`, and add `_type` and `_status`. Set `id` to the filename stem (for example `2026-12-05-late-payment-desk`) and `url` to the markdown path relative to the feed file (`./2026-12-05-late-payment-desk.md`). Do **not** add items with `status: superseded` to `feed.json`.
5. Add a new row at the **top** of the list in `newsfeed/index.md`.
6. Commit to `intercity-law-desk` (or a fresh branch off `main`) and open a pull request. Never push these updates to `main`.

Seeded item: `newsfeed/2026-12-05-late-payment-desk.md` (brief 002, draft). Brief 001 is kept as `newsfeed/2026-12-05-late-payment-desk-v1-superseded.md` and is not in the feed.

## Technical blockers (as of 5 December 2026)

These still come before any SEO or content work:

1. `intercitylaw.com` 301-redirects to `fern-tulip-finch-bird.grok.me`.
2. The preview host sends `X-Robots-Tag: noindex`.
3. A JavaScript visitor-check screen hides the real content from crawlers (and raises a privacy question).
4. Live `robots.txt` and `sitemap.xml` are still missing from `public/`.

## Disclaimer

Intercity Law is an unregulated platform of business tools and information. It is not a law firm, is not regulated by the SRA or any other legal services regulator, and does not give legal advice. Using this site does not create a solicitor-client relationship. The tools are general information only, inspired by and modelled on recognised best practice; they are not written for your circumstances. For advice on your situation, take it from a qualified, regulated lawyer. Liability is excluded or limited to the fullest extent the law allows.
