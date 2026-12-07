# Intercity Law Desk: law-firm research pack

Market research on the top 10 law firms in eight English-speaking markets: United States, United Kingdom, Canada, Australia, New Zealand, Ireland, South Africa and Singapore. Built 7 December 2026 by Intercity Law Desk for Intercity Law (Gerber Enterprises).

Intercity Law is an unregulated platform of business tools. It is not a law firm and gives no legal advice. Everything in this folder is market research and public news only. Nothing here implies any affiliation, endorsement or partnership with any firm named, and Intercity Law is never described as a solicitor or a law firm.

## Layout

| Path | What it is |
| --- | --- |
| `master-list.json` | Structured master list: 80 firms (10 per country). Fields: `country`, `rank`, `firm`, `slug`, `hq`, `revenue_or_headcount`, `ranking_basis`, `ranking_source_url`, `website`, `key_practices`, `last_checked` (plus `magic_circle` for the UK). |
| `master-list.md` | Readable version, one table per country, with the ranking basis and source for each. |
| `profiles/<slug>.md` | One profile per firm. YAML front matter, then Overview, Key practices, 2026 financials and rankings, Recent news, Partner moves, Deals, AI adoption, Sources, and the disclaimer. |
| `digests/` | Daily firm news-watch digests, named `digest-YYYY-MM-DD.md`. Empty for now. |
| `research/` | Working notes used to fill the researched profiles. |
| `build.py`, `gen.py` | Scripts that regenerate `master-list.json`, `master-list.md` and the profiles. Edit the data in `build.py` (master list) or `research/full-profiles.json` (researched sections), then run both. |

## Profile status

- **Full profiles (10):** US top 5 (Kirkland & Ellis, Latham & Watkins, DLA Piper, Gibson Dunn, Skadden) and the UK Magic Circle (A&O Shearman, Clifford Chance, Linklaters, Freshfields, Slaughter and May). Sections are filled with sourced claims, each linked.
- **Skeletons (70):** front matter and key practices filled; other sections left as placeholders.

## How the news watch writes here

1. Each run saves a short digest to `digests/digest-YYYY-MM-DD.md`: new deals, awards, partner moves, financials, controversies and AI adoption, with source links.
2. Each new item is also appended, dated and linked, under the matching section of the firm's profile (`Recent news`, `Partner moves`, `Deals` or `AI adoption`), and the profile's `last_updated` date is changed.
3. Duplicate stories are not added twice. Controversies are reported only from reliable published sources and worded neutrally.
4. Commits go to the `intercity-law-desk` branch only, never to `main`. Nothing is published to the website without the owner's approval.

## Ranking bases (differ by country)

- US: Am Law 100 2026, gross revenue FY2025.
- UK: Law Gazette Top-50 financial results table 2026 (live), revenue. Freshfields placed on its latest filed accounts; Slaughter and May included for Magic Circle coverage (revenue not published).
- Canada: Lexpert largest firms, total lawyers.
- Australia: AFR Law Partnership Survey H1 2026, partnership size.
- New Zealand: NZ Law Society register lawyer counts (Find A Lawyer, Dec 2026).
- Ireland: Law Society of Ireland 2025 snapshot, practising solicitors (private firms only).
- South Africa: Legal Internationals points ranking, 7 Dec 2026.
- Singapore: ALB Asia November 2026, total lawyers.

---

*Market research summary compiled from public sources. Intercity Law is not a law firm, is not regulated, has no affiliation with any firm named, and this is not legal advice.*
