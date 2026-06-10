"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { Code2 } from "lucide-react";

export function LoginForm({ githubEnabled, registered }: { githubEnabled: boolean; registered: boolean }) {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  async function submit(formData: FormData) {
    setPending(true); setError("");
    const result = await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirect: false,
      callbackUrl: "/dashboard",
    });
    setPending(false);
    if (result?.error) setError("The email or password is incorrect.");
    else window.location.href = result?.url ?? "/dashboard";
  }
  return <form action={submit} className="auth-form">
    {registered && <div className="form-success">Account created. Sign in to continue.</div>}
    {error && <div className="form-error">{error}</div>}
    <label>Email address<input name="email" type="email" autoComplete="email" required placeholder="you@company.com" /></label>
    <label>Password<input name="password" type="password" autoComplete="current-password" required placeholder="At least 8 characters" /></label>
    <button className="button primary full" disabled={pending}>{pending ? "Signing in…" : "Sign in"}</button>
    {githubEnabled && <><div className="divider"><span>or</span></div><button type="button" className="button secondary full" onClick={() => signIn("github", { callbackUrl: "/dashboard" })}><Code2 size={17} /> Continue with GitHub</button></>}
  </form>;
}
