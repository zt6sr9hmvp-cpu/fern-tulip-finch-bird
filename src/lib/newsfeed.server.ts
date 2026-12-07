import type { Sql } from "./db.ts";
import type { CountryId } from "./matters.ts";
import type { Newsfeed, NewsfeedFeed, NewsfeedItem, NewsfeedKind } from "./newsfeed.ts";

type Row = {
  id: number;
  feed: NewsfeedFeed;
  kind: NewsfeedKind;
  country: CountryId | null;
  title: string;
  body: string | null;
  url: string | null;
  source: string | null;
  published_at: string | Date;
};

/** Public-safe event only: callers must never pass client names or matter text. */
export async function recordNewsfeedEvent(
  sql: Sql,
  event: {
    feed: NewsfeedFeed;
    kind: NewsfeedKind;
    country?: CountryId | null;
    title: string;
    body?: string | null;
  },
) {
  await sql`
    insert into newsfeed_items (feed, kind, country, title, body, source)
    values (${event.feed}, ${event.kind}, ${event.country ?? null}, ${event.title},
            ${event.body ?? null}, 'platform')`;
}

function placeholder(
  feed: NewsfeedFeed,
  kind: NewsfeedKind,
  title: string,
  body: string,
  country: CountryId | null = null,
): NewsfeedItem {
  return {
    id: `placeholder-${feed}-${title}`,
    feed,
    kind,
    country,
    title,
    body,
    url: null,
    source: "placeholder",
    publishedAt: new Date(0).toISOString(),
    placeholder: true,
  };
}

/** Shown until aggregation fills a feed. Replace by inserting into `newsfeed_items`. */
export const PLACEHOLDERS: Record<NewsfeedFeed, NewsfeedItem[]> = {
  uk_solicitors: [
    placeholder(
      "uk_solicitors",
      "solicitor_joined",
      "Daily top 100 UK solicitors activity",
      "Sample entry. Activity from ranked UK solicitors will appear here once the data source is connected.",
      "GB",
    ),
  ],
  us_solicitors: [
    placeholder(
      "us_solicitors",
      "solicitor_joined",
      "Daily top 100 US solicitors activity",
      "Sample entry. Activity from ranked US solicitors will appear here once the data source is connected.",
      "US",
    ),
  ],
  precedents: [
    placeholder(
      "precedents",
      "precedent",
      "Case precedents and legal updates",
      "Sample entry. Daily precedents and legal updates will appear here once a source is connected.",
    ),
  ],
  repositories: [
    placeholder(
      "repositories",
      "repository_update",
      "Team relevant repositories",
      "Sample entry. Repositories paired to your team and services will appear here.",
    ),
  ],
  network: [
    placeholder(
      "network",
      "service_integrated",
      "Service integrations",
      "Sample entry. Matters opened and closed, new solicitors and integrated services will appear here.",
    ),
  ],
};

function toItem(row: Row): NewsfeedItem {
  return {
    id: String(row.id),
    feed: row.feed,
    kind: row.kind,
    country: row.country,
    title: row.title,
    body: row.body,
    url: row.url && /^https?:\/\//i.test(row.url) ? row.url : null,
    source: row.source,
    publishedAt: new Date(row.published_at).toISOString(),
    placeholder: false,
  };
}

export async function getNewsfeed(sql: Sql, limit = 20): Promise<Newsfeed> {
  const feeds = Object.keys(PLACEHOLDERS) as NewsfeedFeed[];
  const entries = await Promise.all(
    feeds.map(async (feed) => {
      const rows = await sql<Row>`
        select id, feed, kind, country, title, body, url, source, published_at
        from newsfeed_items where feed = ${feed}
        order by published_at desc, id desc limit ${limit}`;
      return [feed, rows.length ? rows.map(toItem) : PLACEHOLDERS[feed]] as const;
    }),
  );
  return Object.fromEntries(entries) as Newsfeed;
}
