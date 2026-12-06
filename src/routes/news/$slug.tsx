import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { NewsMarkdown } from "@/components/news-markdown";
import { getNews } from "@/lib/news.functions";

export const Route = createFileRoute("/news/$slug")({
  loader: async ({ params }) => {
    const post = await getNews({ data: { slug: params.slug } });
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.title} — Intercity Law` : "News — Intercity Law" },
      ...(loaderData ? [{ name: "description", content: loaderData.summary }] : []),
      ...(loaderData?.status === "draft" ? [{ name: "robots", content: "noindex" }] : []),
    ],
  }),
  notFoundComponent: () => (
    <div>
      <p className="text-base text-muted">That item is not available.</p>
      <Link to="/news" className="mt-4 inline-block text-accent underline">
        Back to news
      </Link>
    </div>
  ),
  component: NewsPost,
});

function NewsPost() {
  const post = Route.useLoaderData();
  return (
    <article className="max-w-3xl">
      <Link to="/news" className="text-sm text-muted hover:text-ink">
        ← News
      </Link>
      {post.status === "draft" ? (
        <p className="mt-4 border border-line bg-elevated px-3 py-2 text-xs tracking-widest text-muted">
          DRAFT. Visible on preview builds only. Not published.
        </p>
      ) : null}
      <p className="mt-6 text-xs tracking-widest text-muted">{post.date.slice(0, 10)}</p>
      <h1 className="mt-3 font-display text-3xl text-ink sm:text-5xl">{post.title}</h1>
      <NewsMarkdown source={post.body} />
    </article>
  );
}
