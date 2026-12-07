import type { CountryId } from "./matters.ts";

export const NEWSFEED_FEEDS = [
  { id: "uk_solicitors", label: "Top 100 UK solicitors" },
  { id: "us_solicitors", label: "Top 100 US solicitors" },
  { id: "precedents", label: "Precedents and legal updates" },
  { id: "repositories", label: "Team repositories" },
  { id: "network", label: "Network activity" },
] as const;

export type NewsfeedFeed = (typeof NEWSFEED_FEEDS)[number]["id"];

export type NewsfeedKind =
  | "matter_created"
  | "matter_closed"
  | "solicitor_joined"
  | "service_integrated"
  | "precedent"
  | "legal_update"
  | "repository_update";

export type NewsfeedItem = {
  id: string;
  feed: NewsfeedFeed;
  kind: NewsfeedKind;
  country: CountryId | null;
  title: string;
  body: string | null;
  url: string | null;
  source: string | null;
  publishedAt: string;
  /** True for sample rows shown until a feed has real aggregated content. */
  placeholder: boolean;
};

export type Newsfeed = Record<NewsfeedFeed, NewsfeedItem[]>;

export function kindLabel(kind: NewsfeedKind) {
  switch (kind) {
    case "matter_created":
      return "Matter opened";
    case "matter_closed":
      return "Matter closed";
    case "solicitor_joined":
      return "Solicitor joined";
    case "service_integrated":
      return "Service integrated";
    case "precedent":
      return "Precedent";
    case "legal_update":
      return "Legal update";
    case "repository_update":
      return "Repository";
  }
}
