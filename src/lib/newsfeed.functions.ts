import { createServerFn } from "@tanstack/react-start";
import { getSql } from "@/lib/db";
import { authMiddleware } from "@/lib/auth/middleware";
import { getNewsfeed } from "@/lib/newsfeed.server";

export const loadNewsfeed = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async () => getNewsfeed(await getSql()));
