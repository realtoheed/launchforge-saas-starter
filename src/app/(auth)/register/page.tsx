import Link from "next/link";
import { RegisterForm } from "@/components/register-form";

export default function RegisterPage() {
  return <div className="auth-card"><div className="auth-title"><span className="mobile-logo">LaunchForge</span><h2>Create your workspace</h2><p>Get the complete SaaS foundation running in minutes.</p></div><RegisterForm /><p className="auth-switch">Already have an account? <Link href="/login">Sign in</Link></p></div>;
}
