import Link from "next/link";
import { ArrowRight, Check, Code2, CreditCard, Database, KeyRound, Layers3, LockKeyhole, Mail, Users } from "lucide-react";
import { Logo } from "@/components/logo";

const features = [
  { icon: KeyRound, title: "Authentication", text: "Credentials and GitHub OAuth, secure sessions, protected routes, and extensible providers." },
  { icon: Users, title: "Teams & roles", text: "Organizations, invitations, and owner, admin, member, and viewer permissions." },
  { icon: CreditCard, title: "Stripe billing", text: "Subscription Checkout, customer portal, webhook synchronization, and plan state." },
  { icon: Database, title: "Production data", text: "PostgreSQL, Prisma migrations, typed queries, audit logs, and API keys." },
  { icon: Mail, title: "Product infrastructure", text: "Transactional email, file uploads, background jobs, and rate limiting." },
  { icon: LockKeyhole, title: "Secure defaults", text: "Environment validation, hashed secrets, tenancy boundaries, and request authorization." },
];

export default function Home() {
  return (
    <main>
      <nav className="landing-nav shell">
        <Logo />
        <div className="landing-links">
          <a href="#features">Features</a><a href="#stack">Stack</a><a href="#docs">Documentation</a>
        </div>
        <div className="nav-actions">
          <Link href="/login" className="button ghost">Sign in</Link>
          <Link href="/register" className="button primary">Use the starter <ArrowRight size={16} /></Link>
        </div>
      </nav>

      <section className="hero shell">
        <div className="hero-copy">
          <div className="badge"><span /> Open-source SaaS foundation</div>
          <h1>Ship your product.<br /><em>Not the boilerplate.</em></h1>
          <p>LaunchForge gives you the production infrastructure every SaaS needs, already integrated, typed, and ready to extend.</p>
          <div className="hero-actions">
            <Link href="/register" className="button primary large">Start building <ArrowRight size={18} /></Link>
            <a href="https://github.com/" className="button secondary large">View on GitHub</a>
          </div>
          <div className="hero-proof"><span><Check size={14} /> MIT licensed</span><span><Check size={14} /> TypeScript</span><span><Check size={14} /> No vendor lock-in</span></div>
        </div>
        <div className="product-frame">
          <div className="window-bar"><i /><i /><i /><span>app.launchforge.dev/dashboard</span></div>
          <div className="mini-app">
            <aside><Logo compact /><span className="mini-active">Overview</span><span>Projects</span><span>Team</span><span>Billing</span><span>API keys</span></aside>
            <section>
              <div className="mini-head"><div><small>Acme workspace</small><strong>Good morning, Maya</strong></div><button>New project</button></div>
              <div className="mini-stats"><div><small>Active users</small><strong>2,840</strong><b>+12.5%</b></div><div><small>Monthly revenue</small><strong>$24,680</strong><b>+8.2%</b></div><div><small>Projects</small><strong>12</strong><b>3 active</b></div></div>
              <div className="mini-chart"><div><strong>Revenue overview</strong><span>Last 6 months</span></div><svg viewBox="0 0 500 150" preserveAspectRatio="none"><path d="M0 130C45 120 55 96 95 105s55-56 95-39 58 35 98-1 58-13 98-37 55 10 114-23"/><path className="fill" d="M0 130C45 120 55 96 95 105s55-56 95-39 58 35 98-1 58-13 98-37 55 10 114-23V150H0Z"/></svg></div>
            </section>
          </div>
          <div className="float-card code-card"><Code2 size={18} /><div><strong>Type-safe</strong><span>End to end</span></div></div>
          <div className="float-card deploy-card"><span className="success-dot" /><div><strong>Deployment ready</strong><span>All checks passed</span></div></div>
        </div>
      </section>

      <section className="logo-strip"><span>Built with</span><b>Next.js</b><b>PostgreSQL</b><b>Prisma</b><b>Auth.js</b><b>Stripe</b><b>Tailwind</b></section>

      <section className="feature-section shell" id="features">
        <div className="section-heading"><span>Everything connected</span><h2>Months of foundation work,<br />already done.</h2><p>Each module is production-minded, independently replaceable, and documented for extension.</p></div>
        <div className="feature-grid">{features.map(({ icon: Icon, title, text }) => <article key={title}><div className="feature-icon"><Icon size={21} /></div><h3>{title}</h3><p>{text}</p><a href="#docs">Explore module <ArrowRight size={14} /></a></article>)}</div>
      </section>

      <section className="architecture shell" id="stack">
        <div className="architecture-copy"><span className="eyebrow">Designed to evolve</span><h2>A clean architecture your team can understand.</h2><p>Application concerns are separated into domain modules, server actions, providers, and routes. Replace a service without rewriting your product.</p><ul><li><Check size={16} /> Strict TypeScript and validated environment variables</li><li><Check size={16} /> Database-enforced organization boundaries</li><li><Check size={16} /> Provider wrappers for billing, email, jobs, and storage</li><li><Check size={16} /> Docker, tests, CI, and health checks included</li></ul></div>
        <div className="architecture-map"><div className="map-core"><Layers3 />Your product</div><div className="map-row"><span>Auth</span><span>Teams</span><span>Billing</span></div><div className="map-row"><span>Database</span><span>Email</span><span>Uploads</span></div><div className="map-row"><span>Jobs</span><span>Audit</span><span>API</span></div></div>
      </section>

      <section className="cta shell" id="docs"><div><span className="eyebrow">Build from a stronger starting point</span><h2>Your next SaaS begins here.</h2><p>Clone it, configure your providers, and start shipping the part only you can build.</p></div><Link href="/register" className="button light large">Create your workspace <ArrowRight size={18} /></Link></section>
      <footer className="shell"><Logo /><p>Production-ready SaaS infrastructure, open source.</p><span>MIT License · 2026</span></footer>
    </main>
  );
}
