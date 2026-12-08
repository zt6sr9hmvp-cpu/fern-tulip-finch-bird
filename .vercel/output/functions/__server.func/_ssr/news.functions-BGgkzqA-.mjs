import { t as createServerFn } from "./ssr.mjs";
import { o as object, s as string } from "../_libs/zod.mjs";
import { t as createServerRpc } from "./createServerRpc-A6pJPYTF.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/news.functions-BGgkzqA-.js
var listNews_createServerFn_handler = createServerRpc({
	id: "44d880232a871616b36fad6ca0bbea7332a21320a6e09f57c552f0b06699ff94",
	name: "listNews",
	filename: "src/lib/news.functions.ts"
}, (opts) => listNews.__executeServer(opts));
var listNews = createServerFn({ method: "GET" }).handler(listNews_createServerFn_handler, async () => {
	const { visiblePosts } = await import("./newsfeed.server-CMy7WYlT.mjs");
	return visiblePosts().map(({ body: _body, ...rest }) => rest);
});
var slugSchema = object({ slug: string().regex(/^\d{4}-\d{2}-\d{2}-[a-z0-9-]+$/) });
var getNews_createServerFn_handler = createServerRpc({
	id: "bfbec92a60869ea1e09c7f95f0839b6952da957ddfb9e9d7e780b3072625bd4f",
	name: "getNews",
	filename: "src/lib/news.functions.ts"
}, (opts) => getNews.__executeServer(opts));
var getNews = createServerFn({ method: "GET" }).validator((input) => slugSchema.parse(input)).handler(getNews_createServerFn_handler, async ({ data }) => {
	const { visiblePosts } = await import("./newsfeed.server-CMy7WYlT.mjs");
	return visiblePosts().find((p) => p.slug === data.slug) ?? null;
});
//#endregion
export { getNews_createServerFn_handler, listNews_createServerFn_handler };
