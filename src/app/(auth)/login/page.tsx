import Link from "next/link";
import { LoginForm } from "@/components/login-form";
import { env } from "@/lib/env";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ registered?: string }> }) {
  const params = await searchParams;
  return <div className="auth-card"><div className="auth-title"><span className="mobile-logo">LaunchForge</span><h2>Welcome back</h2><p>Sign in to continue to your workspace.</p></div><LoginForm githubEnabled={Boolean(env.GITHUB_ID && env.GITHUB_SECRET)} registered={params.registered === "1"} /><p className="auth-switch">New to LaunchForge? <Link href="/register">Create an account</Link></p></div>;
}
