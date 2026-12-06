import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AuthRequired } from "@/components/auth-required";
import { loadNewsfeed } from "@/lib/newsfeed.functions";
import { NEWSFEED_FEEDS, kindLabel, type Newsfeed } from "@/lib/newsfeed";

export const Route = createFileRoute("/newsfeed")({
  head: () => ({ meta: [{ title: "Newsfeed — Intercity Law" }] }),
  component: () => (
    <AuthRequired>
      <NewsfeedPage />
    </AuthRequired>
  ),
});

function NewsfeedPage() {
  const [feed, setFeed] = useState<Newsfeed | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    loadNewsfeed()
      .then(setFeed)
      .catch(() => setError("The newsfeed could not be loaded."));
  }, []);

  if (error) return <p className="text-sm text-open">{error}</p>;
  if (!feed) return <p className="text-sm text-muted">Loading the newsfeed.</p>;

  return (
    <div className="flex flex-col gap-10">
      <header className="max-w-2xl">
        <p className="text-xs font-medium tracking-widest text-accent">NEWSFEED</p>
        <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">What is moving</h1>
        <p className="mt-4 text-base text-muted">
          Daily activity from the top 100 solicitors in the UK and the US, precedents, and the repositories
          your team follows. Sample entries are marked until live sources are connected.
        </p>
      </header>
      <div className="grid gap-10 lg:grid-cols-2">
        {NEWSFEED_FEEDS.map((section) => (
          <section key={section.id}>
            <h2 className="font-display text-2xl">{section.label}</h2>
            <ul className="mt-4 divide-y divide-line border border-line">
              {feed[section.id].map((item) => (
                <li key={item.id} className="px-4 py-3">
                  <p className="text-xs tracking-wide text-muted">
                    {kindLabel(item.kind)}
                    {item.country ? ` · ${item.country}` : ""}
                    {item.placeholder
                      ? " · sample"
                      : ` · ${new Date(item.publishedAt).toLocaleDateString("en-GB")}${item.source ? ` · via ${item.source}` : ""}`}
                  </p>
                  <p className="mt-1 text-sm text-ink">
                    {item.url ? (
                      <a href={item.url} rel="noopener noreferrer" className="text-accent">
                        {item.title}
                      </a>
                    ) : (
                      item.title
                    )}
                  </p>
                  {item.body ? <p className="mt-1 text-xs text-muted">{item.body}</p> : null}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
