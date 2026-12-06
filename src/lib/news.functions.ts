import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export type NewsListItem = {
  slug: string;
  title: string;
  date: string;
  type: string;
  tags: string[];
  summary: string;
  status: "draft" | "published" | "superseded";
};

export const listNews = createServerFn({ method: "GET" }).handler(async (): Promise<NewsListItem[]> => {
  const { visiblePosts } = await import("@/lib/newsfeed.server");
  return visiblePosts().map(({ body: _body, ...rest }) => rest);
});

const slugSchema = z.object({ slug: z.string().regex(/^\d{4}-\d{2}-\d{2}-[a-z0-9-]+$/) });

export const getNews = createServerFn({ method: "GET" })
  .validator((input: unknown) => slugSchema.parse(input))
  .handler(async ({ data }) => {
    const { visiblePosts } = await import("@/lib/newsfeed.server");
    return visiblePosts().find((p) => p.slug === data.slug) ?? null;
  });
