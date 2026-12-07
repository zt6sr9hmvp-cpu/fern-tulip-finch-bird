import json, os
OUT = "/workspace/intercitylaw/firms"
LC = "2026-12-07"
DISC = "Market research summary compiled from public sources. Intercity Law is not a law firm, is not regulated, has no affiliation with this firm, and this is not legal advice."

AML = "https://abovethelaw.com/2026/04/the-2026-am-law-100-is-out-and-surprise-the-rich-law-firms-got-richer/"
AML2 = "https://legaldesire.com/am-law-100-2026/"
LG = "https://www.lawgazette.co.uk/news/top-50-financial-results-table-2026-updated-live/5127221.article"
FRESH_ACC = "https://theaccounts.uk/company/OC334789/freshfields-llp/"
LF_UK = "https://www.lawfuel.com/the-largest-uk-law-firms-2026/"
LEXP = "https://www.lexpert.ca/canadas-largest-law-firms"
PB_AU = "https://www.pointblank.law/p/the-firms-with-the-best-and-worst-odds-of-making-partner-in-2026"
FAL_NZ = "https://findalawyer.co.nz/research/lawyers-in-new-zealand"
LFI_NZ = "https://lawyerfinder.co.nz/law-firms/largest"
IE = "https://www.lawsociety.ie/about-us/annual-report/2025-snapshot/"
ZA = "https://www.legalinternationals.com/rankings/south-africa"
SG = "https://www.legalbusinessonline.com/sites/default/files/e-magazines/ALB-ASIA-NOVEMBER-2026/20/"

B_US = "Am Law 100 2026 (The American Lawyer, published 14 Apr 2026), gross revenue for FY2025"
B_UK = "Law Gazette Top-50 financial results table 2026 (live; 2025/26 results, read 7 Dec 2026), revenue"
B_CA = "Lexpert 'Largest Firms' in Canada, total lawyers (edition year not stated on page; read 7 Dec 2026)"
B_AU = "AFR Law Partnership Survey, first half 2026 (partner numbers), as tabulated by Point Blank (5 Jul 2026), partnership size"
B_NZ = "NZ Law Society register lawyer counts, Find A Lawyer (register checked 30 Nov-2 Dec 2026)"
B_IE = "Law Society of Ireland 2025 snapshot, top employers of practising solicitors at 31 Dec 2025 (private law firms only; ranks assigned by headcount)"
B_ZA = "Legal Internationals South Africa ranking by points (published 7 Dec 2026): half independent research recognitions, half five weighted categories"
B_SG = "Asian Legal Business (ALB Asia) November 2026, Singapore firms by total lawyers"

def F(country, rank, firm, slug, hq, val, basis, src, web, kp, **kw):
    d = dict(country=country, rank=rank, firm=firm, slug=slug, hq=hq, revenue_or_headcount=val,
             ranking_basis=basis, ranking_source_url=src, website=web, key_practices=kp, last_checked=LC)
    d.update(kw)
    return d

firms = []
# US
us = [
 (1,"Kirkland & Ellis","kirkland-ellis","Chicago, IL, USA","USD 10.556bn gross revenue (FY2025, +19.93%)","https://www.kirkland.com",["Private equity","M&A","Debt finance","Restructuring","Litigation","Investment funds"]),
 (2,"Latham & Watkins","latham-watkins","Los Angeles, CA, USA (firm describes itself as having no headquarters)","USD 8.300bn gross revenue (FY2025, +18.57%)","https://www.lw.com",["M&A","Capital markets","Finance","Litigation","Private equity","Investment funds"]),
 (3,"DLA Piper","dla-piper","London, UK (global office; Am Law ranks DLA Piper among US firms)","USD 4.583bn gross revenue (FY2025, +8.10%)","https://www.dlapiper.com",["Corporate","Finance","Litigation and arbitration","Real estate","Intellectual property","Regulatory"]),
 (4,"Gibson, Dunn & Crutcher","gibson-dunn","Los Angeles, CA, USA","USD 4.211bn gross revenue (FY2025, +18.37%)","https://www.gibsondunn.com",["Litigation","M&A","Private equity","Private funds","Real estate","Regulatory"]),
 (5,"Skadden, Arps, Slate, Meagher & Flom","skadden","New York, NY, USA","USD 4.073bn gross revenue (FY2025, +11.00%)","https://www.skadden.com",["M&A","Litigation","Capital markets","Restructuring","Tax","Banking"]),
 (6,"Sidley Austin","sidley-austin","Chicago, IL, USA","USD 3.738bn gross revenue (FY2025, +8.68%)","https://www.sidley.com",["Corporate","Litigation","Regulatory","Investment funds","Life sciences"]),
 (7,"Ropes & Gray","ropes-gray","Boston, MA, USA","USD 3.737bn gross revenue (FY2025, +9.39%)","https://www.ropesgray.com",["Private equity","Asset management","Healthcare and life sciences","Litigation"]),
 (8,"Baker McKenzie","baker-mckenzie","Chicago, IL, USA","USD 3.640bn gross revenue (FY2025, +7.24%)","https://www.bakermckenzie.com",["Cross-border M&A","Tax","Employment","Dispute resolution","Trade and competition"]),
 (9,"White & Case","white-case","New York, NY, USA","USD 3.594bn gross revenue (FY2025, +8.36%)","https://www.whitecase.com",["M&A","Capital markets","Project finance","International arbitration"]),
 (10,"Simpson Thacher & Bartlett","simpson-thacher","New York, NY, USA","USD 3.553bn gross revenue (FY2025, +22.66%)","https://www.stblaw.com",["M&A","Private equity","Capital markets","Litigation","Investment funds"]),
]
for r,f,s,h,v,w,k in us:
    firms.append(F("United States", r, f, s, h, v, B_US, AML, w, k))

# UK
uk = [
 (1,"Allen Overy Shearman Sterling (A&O Shearman)","ao-shearman","London, UK","GBP 2.8bn revenue (FY to 30 Apr 2026; USD 3.7bn, flat in USD)","https://www.aoshearman.com",["M&A","Banking and finance","Capital markets","Litigation","Regulatory","Legal AI products"]),
 (2,"Clifford Chance","clifford-chance","London, UK","GBP 2.6bn revenue (FY to 30 Apr 2026, +9%)","https://www.cliffordchance.com",["Banking and finance","M&A","Capital markets","Litigation and arbitration","Private capital"]),
 (3,"Linklaters","linklaters","London, UK","GBP 2.47bn revenue (FY to 30 Apr 2026, +6.8%)","https://www.linklaters.com",["Corporate and M&A","Banking","Capital markets","Litigation and arbitration","Projects and energy"]),
 (4,"Freshfields (Freshfields Bruckhaus Deringer)","freshfields","London, UK","GBP 2.248bn turnover (year to 30 Apr 2025, latest filed accounts; FY2026 accounts due 31 Jan 2027)","https://www.freshfields.com",["M&A","Private capital","Antitrust and competition","Disputes","Finance"]),
 (5,"Herbert Smith Freehills Kramer","hsf-kramer","London, UK (and Sydney, Australia)","GBP 1.8bn revenue (FY to 30 Apr 2026, first merged year)","https://www.hsfkramer.com",["Disputes","Corporate","Energy and infrastructure","Finance"]),
 (6,"Ashurst (Ashurst Perkins Coie from June 2026)","ashurst","London, UK","GBP 1.152bn revenue (FY to 30 Apr 2026, +11%; last year before combination with Perkins Coie)","https://www.ashurstperkinscoie.com",["Corporate","Finance","Projects and energy","Disputes"]),
 (7,"Clyde & Co","clyde-co","London, UK","GBP 857m revenue (FY to 30 Apr 2026, +2%)","https://www.clydeco.com",["Insurance and reinsurance","Aviation","Shipping","Trade","Professional liability"]),
 (8,"CMS","cms","London, UK (CMS UK LLP; CMS operates as an international organisation)","GBP 839m revenue (UK LLP, year to 31 Dec 2025, +7.7%)","https://cms.law",["Corporate","Real estate","Tax","Employment","Technology"]),
 (9,"Eversheds Sutherland","eversheds-sutherland","London, UK","GBP 827.1m revenue (FY to 30 Apr 2026, +8%)","https://www.eversheds-sutherland.com",["Corporate","Litigation","Real estate","Employment","Financial services"]),
 (10,"Slaughter and May","slaughter-and-may","London, UK","Not published (firm does not publish results); press estimate c. GBP 650m, unverified","https://www.slaughterandmay.com",["M&A","Corporate","Competition","Financing","Tax","Dispute resolution"]),
]
for r,f,s,h,v,w,k in uk:
    src = FRESH_ACC if s=="freshfields" else (LF_UK if s=="slaughter-and-may" else LG)
    d = F("United Kingdom", r, f, s, h, v, B_UK, src, w, k, magic_circle=True)
    if s in ("hsf-kramer","ashurst","clyde-co","cms","eversheds-sutherland"):
        d["magic_circle"] = False
    if s == "freshfields":
        d["ranking_basis"] = B_UK + "; Freshfields is absent from the Gazette table, figure is from its filed accounts (year to 30 Apr 2025)"
    if s == "slaughter-and-may":
        d["ranking_basis"] = "Included for Magic Circle coverage; Slaughter and May does not publish figures, so its rank by revenue is unverified (would likely sit outside a pure top 10 by revenue)"
    firms.append(d)

# Canada
ca = [
 (1,"Borden Ladner Gervais (BLG)","blg","Toronto, ON, Canada","877 lawyers (Lexpert)","https://www.blg.com",["Corporate","Litigation","Banking","Real estate","Labour and employment"]),
 (2,"Fasken","fasken","Toronto, ON and Montreal, QC, Canada","863 lawyers (Lexpert)","https://www.fasken.com",["Mining","Corporate and M&A","Litigation","Energy","Tax"]),
 (3,"McCarthy Tetrault","mccarthy-tetrault","Toronto, ON, Canada","828 lawyers (Lexpert)","https://www.mccarthy.ca",["M&A","Litigation","Tax","Real estate","Labour and employment"]),
 (4,"Gowling WLG","gowling-wlg","Toronto, ON and Ottawa, ON, Canada","792 lawyers (Lexpert)","https://gowlingwlg.com",["Intellectual property","Corporate","Litigation","Real estate"]),
 (5,"Blake, Cassels & Graydon (Blakes)","blakes","Toronto, ON, Canada","680 lawyers (Lexpert)","https://www.blakes.com",["M&A","Private equity","Litigation","Tax","Competition"]),
 (6,"Osler, Hoskin & Harcourt","osler","Toronto, ON, Canada","617 lawyers (Lexpert)","https://www.osler.com",["M&A","Tax","Litigation","Employment","Regulatory"]),
 (7,"Norton Rose Fulbright Canada","nrf-canada","Toronto, ON, Canada","613 lawyers (Lexpert)","https://www.nortonrosefulbright.com/en-ca",["Banking","Energy","Litigation","Insurance"]),
 (8,"Dentons Canada","dentons-canada","Toronto, ON, Canada","575 lawyers (Lexpert)","https://www.dentons.com/en/global-presence/canada",["Corporate","Litigation","Real estate","Insolvency"]),
 (9,"Stikeman Elliott","stikeman-elliott","Toronto, ON and Montreal, QC, Canada","562 lawyers (Lexpert)","https://www.stikeman.com",["M&A","Securities","Tax","Litigation"]),
 (10,"Miller Thomson","miller-thomson","Toronto, ON, Canada","514 lawyers (Lexpert)","https://www.millerthomson.com",["Corporate","Litigation","Insolvency","Real estate","Labour and employment"]),
]
for r,f,s,h,v,w,k in ca:
    firms.append(F("Canada", r, f, s, h, v, B_CA, LEXP, w, k))

# Australia
au = [
 (1,"HWL Ebsworth Lawyers","hwl-ebsworth","Sydney, NSW, Australia","280 partners (AFR H1 2026)","https://hwlebsworth.com.au",["Insurance","Government","Commercial litigation","Property"]),
 (2,"MinterEllison","minterellison","Sydney, NSW, Australia","239 partners (AFR H1 2026)","https://www.minterellison.com",["Corporate","Government","Disputes","Real estate","Financial services"]),
 (3,"Ashurst Perkins Coie (Australia)","ashurst-perkins-coie-australia","Sydney, NSW, Australia (global: London)","196 partners (AFR H1 2026)","https://www.ashurstperkinscoie.com",["Corporate","Projects","Finance","Disputes"]),
 (4,"Mallesons (formerly King & Wood Mallesons, Australia)","mallesons","Sydney, NSW, Australia","192 partners (AFR H1 2026)","https://www.mallesons.com/au/en/home.html",["Banking and finance","M&A","Disputes","Projects"]),
 (5,"Mills Oakley","mills-oakley","Melbourne, VIC, Australia","191 partners (AFR H1 2026)","https://www.millsoakley.com.au",["Insurance","Property","Construction","Litigation"]),
 (6,"Clayton Utz","clayton-utz","Sydney, NSW, Australia","183 partners (AFR H1 2026)","https://www.claytonutz.com",["Litigation","Government","Corporate","Competition"]),
 (7,"Herbert Smith Freehills Kramer (Australia)","hsf-kramer-australia","Sydney, NSW, Australia (global: London)","177 partners (AFR H1 2026)","https://www.hsfkramer.com",["Disputes","M&A","Resources","Projects"]),
 (8,"Allens","allens","Sydney, NSW, Australia","169 partners (AFR H1 2026)","https://www.allens.com.au",["Corporate","Resources","Disputes","Finance"]),
 (9,"Thomsons (formerly Thomson Geer; AI practice Faculti Lawyers)","thomsons","Adelaide, SA, Australia","160 partners (AFR H1 2026)","https://www.thomsons.com.au",["Insurance","Corporate","Property","Disputes"]),
 (10,"Hall & Wilcox","hall-wilcox","Melbourne, VIC, Australia","156 partners (AFR H1 2026)","https://hallandwilcox.com.au",["Insurance","Corporate","Property","Employment"]),
]
for r,f,s,h,v,w,k in au:
    firms.append(F("Australia", r, f, s, h, v, B_AU, PB_AU, w, k))

# NZ
nz = [
 (1,"Russell McVeagh","russell-mcveagh","Auckland, New Zealand","239 lawyers on register (Find A Lawyer, Dec 2026); 53 equity partners (NBR, 30 Jun 2026)","https://www.russellmcveagh.com",["Corporate and M&A","Banking and finance","Litigation","Competition"]),
 (2,"Chapman Tripp","chapman-tripp","Auckland, New Zealand","228 lawyers on register (Find A Lawyer, Dec 2026); 41 full equity + 13 lockstep partners (NBR, 30 Jun 2026)","https://www.chapmantripp.com",["Corporate","Litigation","Banking","Public law"]),
 (3,"Duncan Cotterill","duncan-cotterill","Christchurch, New Zealand","214 lawyers on register (Find A Lawyer, Dec 2026); 51 partners (NBR, 30 Jun 2026)","https://duncancotterill.com",["Corporate","Property","Litigation","Employment"]),
 (4,"MinterEllisonRuddWatts","minterellisonruddwatts","Auckland, New Zealand","207 lawyers on register (Find A Lawyer, Dec 2026); 49 partners (NBR, 30 Jun 2026)","https://www.minterellison.co.nz",["Corporate","Banking","Disputes","Projects"]),
 (5,"Buddle Findlay","buddle-findlay","Wellington, New Zealand","204 lawyers on register (Find A Lawyer, Dec 2026); 46 partners (NBR, 30 Jun 2026)","https://www.buddlefindlay.com",["Corporate","Public law","Litigation","Property"]),
 (6,"Simpson Grierson","simpson-grierson","Auckland, New Zealand","193 lawyers on register (Find A Lawyer, Dec 2026); 44 partners (NBR, 30 Jun 2026)","https://www.simpsongrierson.com",["Corporate","Infrastructure","Litigation","Local government"]),
 (7,"Bell Gully","bell-gully","Auckland, New Zealand","183 lawyers on register (Find A Lawyer, Dec 2026); 45 partners (NBR, 30 Jun 2026)","https://www.bellgully.com",["Corporate","Banking","Litigation","Tax"]),
 (8,"Dentons Kensington Swan","dentons-kensington-swan","Auckland, New Zealand","150 lawyers on register (Find A Lawyer, Dec 2026); 38 partners (NBR, 30 Jun 2026)","https://www.dentons.com/en/global-presence/new-zealand",["Corporate","Banking","Property","Litigation"]),
 (9,"Meredith Connell","meredith-connell","Auckland, New Zealand","135 lawyers on register (Find A Lawyer, Dec 2026)","https://www.mc.co.nz",["Litigation","Public and regulatory","Corporate","Criminal"]),
 (10,"Anderson Lloyd","anderson-lloyd","Dunedin, New Zealand","122 lawyers on register (Find A Lawyer, Dec 2026)","https://www.al.nz",["Corporate","Property","Resources","Litigation"]),
]
for r,f,s,h,v,w,k in nz:
    firms.append(F("New Zealand", r, f, s, h, v, B_NZ, FAL_NZ, w, k))

# Ireland
ie = [
 (1,"A&L Goodbody","al-goodbody","Dublin, Ireland","399 practising solicitors (31 Dec 2025)","https://www.algoodbody.com",["Corporate","Banking","Litigation","Funds"]),
 (1,"Matheson","matheson","Dublin, Ireland","370 practising solicitors (31 Dec 2025)","https://www.matheson.com",["Funds","Tax","Corporate","Litigation"]),
 (3,"Arthur Cox","arthur-cox","Dublin, Ireland","344 practising solicitors (31 Dec 2025)","https://www.arthurcox.com",["Corporate","Finance","Litigation","Energy"]),
 (4,"Mason Hayes & Curran","mason-hayes-curran","Dublin, Ireland","328 practising solicitors (31 Dec 2025)","https://www.mhc.ie",["Technology","Corporate","Litigation","Real estate"]),
 (5,"McCann FitzGerald","mccann-fitzgerald","Dublin, Ireland","289 practising solicitors (31 Dec 2025)","https://www.mccannfitzgerald.com",["Corporate","Finance","Litigation","Tax"]),
 (6,"William Fry","william-fry","Dublin, Ireland","220 practising solicitors (31 Dec 2025)","https://www.williamfry.com",["Corporate","Funds","Tax","Litigation"]),
 (7,"Byrne Wallace Shields","byrne-wallace-shields","Dublin, Ireland","205 practising solicitors (31 Dec 2025)","https://www.byrnewallaceshields.com",["Corporate","Litigation","Real estate","Employment"]),
 (8,"RDJ (Ronán Daly Jermyn)","rdj","Cork, Ireland","115 practising solicitors (31 Dec 2025)","https://www.rdj.ie",["Insurance","Corporate","Litigation","Property"]),
 (9,"Beauchamps","beauchamps","Dublin, Ireland","105 practising solicitors (31 Dec 2025)","https://www.beauchamps.ie",["Real estate","Corporate","Litigation","Banking"]),
 (10,"Philip Lee","philip-lee","Dublin, Ireland","102 practising solicitors (31 Dec 2025)","https://www.philiplee.ie",["Energy","Planning and environment","Corporate","Litigation"]),
]
# fix tied ranks from the source table (#1 A&L, #2 Matheson, #2 Arthur Cox, #4 MHC...)
ie_ranks = [1,2,3,4,5,6,7,8,9,10]
for (r,f,s,h,v,w,k), rr in zip(ie, ie_ranks):
    d = F("Ireland", rr, f, s, h, v, B_IE, IE, w, k)
    firms.append(d)

# South Africa
za = [
 (1,"Bowmans","bowmans","Johannesburg, South Africa","c. 650 lawyers (Legal Internationals headcount field)","https://www.bowmanslaw.com",["Corporate and M&A","Competition","Banking","Dispute resolution"]),
 (2,"Webber Wentzel","webber-wentzel","Johannesburg, South Africa","450 (Legal Internationals headcount field; LegalAlphabet says 540+, unverified)","https://www.webberwentzel.com",["M&A","Banking","Mining","Dispute resolution"]),
 (3,"ENSafrica","ensafrica","Johannesburg, South Africa","c. 600 lawyers (Legal Internationals headcount field)","https://www.ensafrica.com",["Tax","Projects","Competition","Corporate"]),
 (4,"Cliffe Dekker Hofmeyr (CDH)","cdh","Johannesburg, South Africa","c. 260 lawyers (Legal Internationals headcount field)","https://www.cliffedekkerhofmeyr.com",["Corporate","Real estate","Employment","Tax"]),
 (5,"Werksmans Attorneys","werksmans","Johannesburg, South Africa","200+ lawyers (Legal Internationals headcount field)","https://www.werksmans.com",["Dispute resolution","Corporate","Tax","Insolvency"]),
 (6,"Baker McKenzie Johannesburg","baker-mckenzie-johannesburg","Johannesburg office (global: Chicago, US)","South Africa office headcount n/a (Legal Internationals shows global 6,000)","https://www.bakermckenzie.com/en/locations/emea/south-africa/johannesburg",["Corporate","Mining","Energy","Tax"]),
 (7,"Herbert Smith Freehills Kramer (South Africa)","hsf-kramer-south-africa","Johannesburg office (global: London)","n/a","https://www.hsfkramer.com",["Corporate","Projects","Disputes"]),
 (8,"White & Case (South Africa)","white-case-south-africa","Johannesburg office (global: New York)","n/a","https://www.whitecase.com",["Projects and energy","Finance","M&A"]),
 (9,"Fasken (South Africa)","fasken-south-africa","Johannesburg office (Canadian firm)","n/a","https://www.fasken.com",["Mining","Corporate","Litigation"]),
 (10,"Adams & Adams","adams-adams","Pretoria, South Africa","c. 200 (Legal Internationals headcount field)","https://www.adams.africa",["Intellectual property","Litigation","Commercial"]),
]
for r,f,s,h,v,w,k in za:
    firms.append(F("South Africa", r, f, s, h, v, B_ZA, ZA, w, k))

# Singapore
sg = [
 (1,"Allen & Gledhill","allen-gledhill","Singapore","622 lawyers (161 partners, 294 associates), ALB Nov 2026","https://www.allenandgledhill.com",["Corporate and M&A","Banking","Capital markets","Dispute resolution"]),
 (2,"Rajah & Tann Singapore","rajah-tann","Singapore","553 lawyers (172 partners, 215 associates), ALB Nov 2026","https://www.rajahtannasia.com",["Dispute resolution","Corporate","Restructuring","Competition"]),
 (3,"Drew & Napier","drew-napier","Singapore","453 lawyers (146 partners, 153 associates), ALB Nov 2026","https://www.drewnapier.com",["Litigation","Corporate","Intellectual property","Competition"]),
 (4,"WongPartnership","wongpartnership","Singapore","313 lawyers (118 partners, 195 associates), ALB Nov 2026","https://www.wongpartnership.com",["Corporate","Litigation and arbitration","Banking","Restructuring"]),
 (5,"Dentons Rodyk & Davidson","dentons-rodyk","Singapore","181 lawyers (103 partners, 78 associates), ALB Nov 2026","https://www.dentons.com/en/global-presence/asia-pacific/singapore",["Corporate","Shipping","Intellectual property","Litigation"]),
 (6,"Shook Lin & Bok","shook-lin-bok","Singapore","139 lawyers (57 partners, 75 associates), ALB Nov 2026","https://www.shooklin.com",["Banking","Corporate","Dispute resolution"]),
 (7,"Baker McKenzie Wong & Leow","baker-mckenzie-wong-leow","Singapore","132 lawyers (54 partners, 78 associates), ALB Nov 2026","https://www.bakermckenzie.com/en/locations/asia-pacific/singapore",["Corporate","Tax","Employment","Dispute resolution"]),
 (8,"Clifford Chance (Singapore)","clifford-chance-singapore","Singapore office (global: London)","106 lawyers (24 partners, 71 associates), ALB Nov 2026","https://www.cliffordchance.com",["Banking","Capital markets","Projects","Arbitration"]),
 (9,"Withers KhattarWong","withers-khattarwong","Singapore","92 lawyers (23 partners, 69 associates), ALB Nov 2026","https://www.withersworldwide.com/en-gb/locations/asia-pacific/singapore",["Private client","Corporate","Litigation"]),
 (10,"Lee & Lee","lee-and-lee","Singapore","80 lawyers (43 partners, 33 associates), ALB Nov 2026","https://www.leenlee.com.sg",["Corporate","Banking","Litigation","Conveyancing"]),
]
for r,f,s,h,v,w,k in sg:
    firms.append(F("Singapore", r, f, s, h, v, B_SG, SG, w, k))

json.dump(firms, open(f"{OUT}/master-list.json","w"), indent=2, ensure_ascii=False)
print(len(firms))
from collections import Counter
print(Counter(f["country"] for f in firms))
