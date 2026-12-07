import { authClient } from "@/lib/auth/client";

// Same sessionStorage key the pre-wired client uses for the live-preview
// bearer token (cookies are partitioned inside the preview iframe).
const BEARER_KEY = "grok-auth.bearer-token";

function rememberBearer(ctx: { response: Response }) {
  const token = ctx.response.headers.get("set-auth-token");
  if (!token) return;
  try {
    window.sessionStorage.setItem(BEARER_KEY, token);
  } catch {
    /* storage unavailable — cookie auth still applies when deployed */
  }
}

export async function emailSignIn(email: string, password: string) {
  const result = await authClient.signIn.email(
    { email, password },
    { onSuccess: rememberBearer },
  );
  if (result.error) throw new Error(result.error.message || "Sign in failed.");
}

export async function emailSignUp(name: string, email: string, password: string) {
  const result = await authClient.signUp.email(
    { name, email, password },
    { onSuccess: rememberBearer },
  );
  if (result.error) throw new Error(result.error.message || "Registration failed.");
}
