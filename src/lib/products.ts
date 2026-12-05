export type Product = {
  slug: string;
  number: string;
  name: string;
  group: string;
  summary: string;
  detail: string;
  free?: boolean;
  href: string;
};

export const PRODUCTS: Product[] = [
  {
    slug: "formulaw",
    number: "FL",
    name: "FormuLaw",
    group: "Coverage",
    summary: "Inner and outer threats, and a case built before any report is written.",
    detail:
      "Name the business. Mark what is happening inside it and what is coming from the market. FormuLaw drafts the case to hold now, not the report.",
    href: "/formulaw",
  },
  {
    slug: "grove",
    number: "01",
    name: "The Grove",
    group: "Chambers",
    free: true,
    summary: "A locked room for chat, voice, or video. The key never leaves the link.",
    detail:
      "Open a chamber and send the full link. Text is encrypted in the browser before it is stored. Voice and video connect the two people directly.",
    href: "/grove",
  },
  {
    slug: "lawyer-in-pocket",
    number: "02",
    name: "Lawyer in Pocket",
    group: "Rights",
    summary: "One press when a client is stopped. It asks for the collar number and states why you are there.",
    detail:
      "Speaks a calm script the officer can also read. You write the collar number down while the stop is happening.",
    href: "/pocket",
  },
  {
    slug: "late-payment",
    number: "03",
    name: "Late Payment Desk",
    group: "Finance",
    summary: "Statutory interest and fixed compensation on an overdue commercial debt.",
    detail:
      "Works the Late Payment of Commercial Debts (Interest) Act 1998: 8 percentage points over Bank Rate, plus the fixed sum.",
    href: "/products/late-payment",
  },
  {
    slug: "mutual-nda",
    number: "04",
    name: "Mutual NDA",
    group: "Contracts",
    summary: "A short mutual confidentiality agreement for England and Wales.",
    detail: "Two parties, a purpose, a term. Copy it or download it. Have a lawyer read it before anyone signs.",
    href: "/products/mutual-nda",
  },
  {
    slug: "term-sheet",
    number: "05",
    name: "Term Sheet Desk",
    group: "Finance",
    summary: "A one-page equity round outline: price, pool, and who owns what after the money.",
    detail: "Illustrative arithmetic for a priced round. It is a sketch, not a subscription agreement.",
    href: "/products/term-sheet",
  },
  {
    slug: "letter-before-action",
    number: "06",
    name: "Letter Before Action",
    group: "Disputes",
    summary: "A commercial debt letter that states the sum, the invoices, and a date to pay.",
    detail: "Sets out the claim in plain sentences before anyone issues proceedings.",
    href: "/products/letter-before-action",
  },
  {
    slug: "share-options",
    number: "07",
    name: "Share Option Sketch",
    group: "Finance",
    summary: "What a grant is worth at an exit, before tax and before the lawyers argue the waterfall.",
    detail: "Outstanding shares, new options, a strike, an equity value. The result is illustrative.",
    href: "/products/share-options",
  },
  {
    slug: "witness-note",
    number: "08",
    name: "Witness Note",
    group: "Rights",
    summary: "A contemporaneous note with the time on it. Stays on this device.",
    detail: "Write what you saw, where, and when. Export a plain text file. Nothing is sent to the desk.",
    href: "/products/witness-note",
  },
  {
    slug: "settlement-range",
    number: "09",
    name: "Settlement Range",
    group: "Disputes",
    summary: "Expected value of fighting a claim against the offer already on the table.",
    detail: "Probability, your costs, adverse costs, and the offer. Arithmetic only — not a valuation.",
    href: "/products/settlement-range",
  },
  {
    slug: "director-duties",
    number: "10",
    name: "Director Duties",
    group: "Companies",
    summary: "The seven statutory duties, and a board note you can tick before a decision.",
    detail: "Companies Act 2006, sections 171 to 177, in short form. Export the note you actually ticked.",
    href: "/products/director-duties",
  },
];

export function findProduct(slug: string) {
  return PRODUCTS.find((product) => product.slug === slug);
}
