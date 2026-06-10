"use client";

import { useActionState } from "react";
import { register, type FormState } from "@/actions/auth";

const initialState: FormState = {};

export function RegisterForm() {
  const [state, action, pending] = useActionState(register, initialState);
  return <form action={action} className="auth-form">
    {state.error && <div className="form-error">{state.error}</div>}
    <label>Full name<input name="name" autoComplete="name" required placeholder="Maya Chen" /></label>
    <label>Work email<input name="email" type="email" autoComplete="email" required placeholder="you@company.com" /></label>
    <label>Password<input name="password" type="password" autoComplete="new-password" minLength={8} required placeholder="At least 8 characters" /></label>
    <button className="button primary full" disabled={pending}>{pending ? "Creating workspace…" : "Create account and workspace"}</button>
    <p className="terms">By continuing, you agree to the Terms and Privacy Policy.</p>
  </form>;
}
