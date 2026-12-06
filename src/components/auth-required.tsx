import type { ReactNode } from "react";
import { RedirectToSignIn } from "@/lib/auth/gates";
import { useCurrentUserState } from "@/lib/auth/use-current-user";

/** Client guard for pages whose data comes from `authMiddleware` server functions. */
export function AuthRequired({ children }: { children: ReactNode }) {
  const { user, isPending } = useCurrentUserState();
  if (isPending) return <p className="text-sm text-muted">Reading your session.</p>;
  if (!user) return <RedirectToSignIn />;
  return children;
}
