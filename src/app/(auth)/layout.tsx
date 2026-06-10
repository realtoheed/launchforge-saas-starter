import { Logo } from "@/components/logo";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return <main className="auth-layout"><section className="auth-aside"><Logo /><div><span className="eyebrow">Production-ready foundation</span><h1>Start with the hard parts already solved.</h1><p>Authentication, teams, billing, email, uploads, background jobs, audit logs, and more.</p></div><blockquote>“LaunchForge gives product teams a clean, understandable starting point without locking them into a black box.”</blockquote></section><section className="auth-content">{children}</section></main>;
}
