import Link from "next/link";
import { Activity, CreditCard, FolderKanban, KeyRound, LayoutDashboard, Settings, Users } from "lucide-react";
import { Logo } from "@/components/logo";

const links = [
  ["/dashboard", "Overview", LayoutDashboard],
  ["/dashboard/projects", "Projects", FolderKanban],
  ["/dashboard/team", "Team", Users],
  ["/dashboard/billing", "Billing", CreditCard],
  ["/dashboard/api-keys", "API keys", KeyRound],
  ["/dashboard/audit", "Audit log", Activity],
  ["/dashboard/settings", "Settings", Settings],
] as const;

export function DashboardNav({ organization }: { organization: { name: string; slug: string } }) {
  return <aside className="dash-nav"><Logo /><div className="workspace-switch"><span>{organization.name.slice(0, 1).toUpperCase()}</span><div><strong>{organization.name}</strong><small>{organization.slug}</small></div><b>⌄</b></div><nav>{links.map(([href, label, Icon]) => <Link href={href} key={href}><Icon size={17} />{label}</Link>)}</nav><div className="nav-help"><strong>Need a hand?</strong><p>Read the implementation guide and module docs.</p><a href="/README.md">Open documentation →</a></div></aside>;
}
