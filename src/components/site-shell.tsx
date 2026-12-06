import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { LocationCheck } from "@/components/location-check";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { cn } from "@/lib/utils";

const ENTRY_KEY = "intercity-entry";
const NOTE_KEY = "intercity-entry-note";

const NAV = [
  { href: "/dashboard", label: "Dashboard", match: (path: string) => path.startsWith("/dashboard") || path.startsWith("/matters") },
  { href: "/formulaw", label: "FormuLaw", match: (path: string) => path.startsWith("/formulaw") },
  { href: "/", label: "Home", match: (path: string) => path === "/" },
  { href: "/products", label: "Register", match: (path: string) => path.startsWith("/products") },
  { href: "/grove", label: "The Grove", match: (path: string) => path.startsWith("/grove") },
  { href: "/pocket", label: "Pocket", match: (path: string) => path.startsWith("/pocket") },
  { href: "/newsfeed", label: "Newsfeed", match: (path: string) => path.startsWith("/newsfeed") },
] as const;

function isChamber(pathname: string) {
  return /^\/grove\/[^/]+/.test(pathname);
}

export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const navigate = useNavigate();
  const { user } = useCurrentUserState();
  // null until sessionStorage is read, so the visitor check never starts for a
  // visitor who has already passed it this session.
  const [entered, setEntered] = useState<boolean | null>(null);
  useEffect(() => {
    try {
      setEntered(sessionStorage.getItem(ENTRY_KEY) === "1");
    } catch {
      setEntered(false);
    }
  }, []);

  if (entered === null) return <div className="min-h-screen bg-paper" />;

  if (!entered) {
    return (
      <div className="min-h-screen bg-paper text-ink">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8">
          <img src="/intercity-mark.jpg" alt="Intercity Law" className="h-12 w-auto" />
          <LocationCheck
            continueLabel={isChamber(pathname) ? "Continue into the chamber" : "Continue to the homepage"}
            onContinue={(note) => {
              sessionStorage.setItem(ENTRY_KEY, "1");
              sessionStorage.setItem(NOTE_KEY, note);
              setEntered(true);
              if (!isChamber(pathname)) void navigate({ to: "/" });
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-3 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <div className="border-b border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-2">
          <p className="text-xs font-medium tracking-widest text-muted">LAW AND FINANCE</p>
          <p className="text-xs font-medium tracking-widest text-muted">
            {user ? (
              <Link to="/dashboard">Dashboard</Link>
            ) : (
              <>
                <Link to="/login">Sign in</Link> · <Link to="/register">Register</Link>
              </>
            )}
          </p>
        </div>
      </div>
      <header className="sticky top-0 z-40 border-b border-line bg-paper/92 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-x-6 gap-y-3 px-4 py-3">
          <Link to="/" className="flex flex-col gap-1">
            <img src="/intercity-mark.jpg" alt="Intercity Law" className="h-10 w-auto sm:h-12" />
            <span className="blue-print">Part of Gerber Enterprises</span>
          </Link>
          <nav className="flex flex-wrap items-center gap-x-1">
            {NAV.map((item) => {
              const active = item.match(pathname);
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={cn(
                    "min-h-11 border-b-2 px-3 py-2 text-sm",
                    active ? "border-accent text-ink" : "border-transparent text-muted hover:text-ink",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>
      <main id="content" className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:py-14">
        {children}
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="font-display text-lg">Intercity Law</p>
            <p className="blue-print mt-2">Part of Gerber Enterprises</p>
          </div>
          <p className="text-xs text-muted sm:text-right">
            A working desk. Matters need an account and an opening fee priced to the size of the business,
            paid by card through Stripe. Using the site does not create a solicitor-client relationship.
            Nothing typed into the visitor check or a witness note is stored on the desk.
          </p>
          <nav className="flex gap-4 text-xs text-muted sm:col-span-2 sm:justify-end">
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
            <Link to="/refunds">Refunds</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
