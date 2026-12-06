import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/newsfeed/ingest")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { grokFeedSecret } = await import("@/lib/env.server");
        const { getSql } = await import("@/lib/db");
        const { handleFeedIngest } = await import("@/lib/feed-ingest.server");
        return handleFeedIngest(request, { secret: grokFeedSecret(), getSql });
      },
    },
  },
});
