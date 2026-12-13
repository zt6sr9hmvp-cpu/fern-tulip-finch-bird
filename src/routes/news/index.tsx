import { createFileRoute, Link } from "@tanstack/react-router";
import { listNews } from "@/lib/news.functions";

export const Route = createFileRoute("/news/")({
  loader: () => listNews(),
  head: () => ({
    meta: [
      { title: "News — Intercity Law" },
      {
        name: "description",
        content:
          "2026 UK legal precedents and the performance of leading solicitors and law firms, profiled by exact niche as public market information by Intercity Law, an unregulated platform of business tools. Not legal advice.",
      },
    ],
  }),
  component: NewsIndex,
});

function NewsIndex() {
  const posts = Route.useLoaderData();
  return (
    <div className="flex flex-col gap-8">
      <header className="max-w-2xl">
        <p className="text-xs font-medium tracking-widest text-muted">NEWS</p>
        <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">2026 precedents and solicitors' performance</h1>
        <p className="mt-4 text-base text-muted">
          Law first. We spotlight new 2026 UK precedents and the public performance of the men and
          women of the law at the top of the market, profiled by their exact niche, from global
          arbitration and leveraged finance to FRAND and Takeover Code work. Intercity Law is an
          unregulated platform of business tools. It is not a law firm, gives no legal advice, and has
          no affiliation with or endorsement of any firm or solicitor named.
        </p>
      </header>
      {posts.length === 0 ? (
        <p className="text-sm text-muted">Nothing published yet.</p>
      ) : (
        <ul className="divide-y divide-line border-y border-line">
          {posts.map((post) => (
            <li key={post.slug} className="py-5">
              <p className="text-xs tracking-widest text-muted">
                {post.date.slice(0, 10)}
                {post.status === "draft" ? " · DRAFT (preview only)" : ""}
              </p>
              <Link to="/news/$slug" params={{ slug: post.slug }} className="mt-2 block font-display text-2xl text-ink">
                {post.title}
              </Link>
              <p className="mt-2 max-w-2xl text-sm text-muted">{post.summary}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
