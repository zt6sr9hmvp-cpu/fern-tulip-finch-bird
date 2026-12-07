import json, os
OUT = "/workspace/intercitylaw/firms"
firms = json.load(open(f"{OUT}/master-list.json"))
full = json.load(open(f"{OUT}/research/full-profiles.json"))
DISC = "Market research summary compiled from public sources. Intercity Law is not a law firm, is not regulated, has no affiliation with this firm, and this is not legal advice."

def q(s): return json.dumps(s, ensure_ascii=False)

# profiles
for f in firms:
    fp = full.get(f["slug"])
    tags = ["law-firm-research", f["country"].lower().replace(" ", "-"), "market-news"]
    if f.get("magic_circle"): tags.append("magic-circle")
    if fp: tags.append("full-profile")
    else: tags.append("skeleton")
    fm = ["---",
          f"firm: {q(f['firm'])}",
          f"slug: {f['slug']}",
          f"country: {q(f['country'])}",
          f"hq: {q(f['hq'])}",
          f"website: {f['website']}",
          f"revenue_or_headcount: {q(f['revenue_or_headcount'])}",
          f"ranking_source: {q(f['ranking_basis'] + ' | ' + f['ranking_source_url'])}",
          "key_practices:" if f["key_practices"] else "key_practices: []"]
    fm += [f"  - {q(k)}" for k in f["key_practices"]]
    fm += ["tags:"] + [f"  - {t}" for t in tags]
    fm += [f"profile_status: {'full' if fp else 'skeleton'}",
           f"last_updated: {f['last_checked']}", "---", ""]
    title = f"# {f['firm']}"
    mc = " (Magic Circle)" if f.get("magic_circle") else ""
    body = [title + mc, "",
            f"**{f['country']} top 10, rank {f['rank']}.** Ranking basis: {f['ranking_basis']}.", ""]
    def sec(name, items, empty):
        out = [f"## {name}", ""]
        if items: out += [f"- {i}" for i in items]
        else: out += [empty]
        out += [""]
        return out
    body += sec("Overview", fp and fp["overview"], "_To be researched. Skeleton profile._")
    body += sec("Key practices", f["key_practices"], "_To be researched._")
    body += sec("2026 financials and rankings", fp and fp["financials"], f"_Headline figure: {f['revenue_or_headcount']}. Source: {f['ranking_source_url']}_")
    body += sec("Recent news", fp and fp["news"], "_Empty. Filled by the firm news watch._")
    body += sec("Partner moves", fp and fp["moves"], "_Empty. Filled by the firm news watch._")
    body += sec("Deals", fp and fp["deals"], "_Empty. Filled by the firm news watch._")
    body += sec("AI adoption", fp and fp["ai"], "_Empty. Filled by the firm news watch._")
    srcs = list(dict.fromkeys(([f["ranking_source_url"]] + (fp["sources"] if fp else []))))
    body += sec("Sources", [f"<{s}>" for s in srcs], "")
    body += ["---", "", f"*{DISC}*", ""]
    open(f"{OUT}/profiles/{f['slug']}.md","w").write("\n".join(fm + body))

# master-list.md
countries = ["United States","United Kingdom","Canada","Australia","New Zealand","Ireland","South Africa","Singapore"]
L = ["# Top 10 law firms by market: master list", "",
     "Compiled 7 December 2026 by Intercity Law Desk for Intercity Law (Gerber Enterprises). Market research only.", "",
     "**Seed data:** no compiled 2026 top-10 seed list was found in the workspace. The closest related material is the UK league table in `newsfeed/2026-12-06-uk-legal-market-2026.md` (Law Gazette Top-50 table). All lists below were built from the public rankings named in each section.", "",
     "**How to read the lists:** each country uses the ranking basis stated above its table. Bases differ (revenue, lawyer headcount, partner count, points), so ranks are not comparable across countries. \"n/a\" means no sourced figure.", ""]
for c in countries:
    rows = [f for f in firms if f["country"] == c]
    L += [f"## {c}", "", f"Ranking basis: {rows[0]['ranking_basis']}. Source: <{rows[0]['ranking_source_url']}>", "",
          "| Rank | Firm | HQ | Revenue / headcount |" + (" Magic Circle |" if c == "United Kingdom" else "") + " Profile |",
          "| --- | --- | --- | --- |" + (" --- |" if c == "United Kingdom" else "") + " --- |"]
    for f in rows:
        mc = "Yes" if f.get("magic_circle") else ""
        L.append(f"| {f['rank']} | {f['firm']} | {f['hq']} | {f['revenue_or_headcount']} |" + (f" {mc} |" if c == "United Kingdom" else "") + f" [profile](profiles/{f['slug']}.md) |")
    L.append("")
    if c == "United Kingdom":
        L += ["Notes:",
              "- The Magic Circle five are A&O Shearman, Clifford Chance, Linklaters, Freshfields and Slaughter and May.",
              "- The Law Gazette's live table does not list Freshfields (it no longer publishes results) or Slaughter and May (it does not publish figures). Freshfields is placed 4th on its latest filed accounts (year to 30 Apr 2025, GBP 2.248bn); its FY2026 accounts are due by 31 Jan 2027. Slaughter and May is placed 10th to cover the Magic Circle; its revenue is unverified.",
              "- Norton Rose Fulbright (GBP 763.5m, EMEAPAC) and Pinsent Masons (GBP 703m) appear in the Gazette table around the bottom of a pure revenue top 10 but are displaced here by Slaughter and May.",
              "- UK-only ordering; US firms with London offices are not included.", ""]
    if c == "Australia":
        L += ["Note: the AFR second-half 2026 survey (3 Dec 2026) reported the first overall drop in partner numbers in at least six years; firm-level second-half figures were paywalled, so the first-half 2026 figures are used. Ashurst combined with Perkins Coie in June 2026; Mallesons (formerly King & Wood Mallesons Australia) separated from KWM China on 31 Mar 2026.", ""]
    if c == "Ireland":
        L += ["Note: state bodies in the Law Society table (Chief State Solicitor's Office, Legal Aid Board, DPP, Central Bank, AIB) are excluded; only private law firms are listed. Ranks are by headcount: A&L Goodbody 399, Matheson 370, Arthur Cox 344. The source table labels both Matheson and Arthur Cox as #2.", ""]
    if c == "New Zealand":
        L += ["Note: a second register-based source, LawyerFinder (read Nov 2026), puts Chapman Tripp (202) ahead of Russell McVeagh (198) but agrees on the top 10 firms. NBR's The Lawyers 2026 calls Chapman Tripp the country's largest law firm.", ""]
    if c == "South Africa":
        L += ["Note: a points-based 'best firms' ranking, not a size ranking. It includes local offices of international firms (Baker McKenzie, HSF Kramer, White & Case, Fasken). Headcounts for those offices are not sourced.", ""]
    if c == "Canada":
        L += ["Note: the Lexpert page does not state its edition year (copyright 2026).", ""]
L += ["---", "", f"*{DISC}*", ""]
open(f"{OUT}/master-list.md","w").write("\n".join(L))
print("ok")
