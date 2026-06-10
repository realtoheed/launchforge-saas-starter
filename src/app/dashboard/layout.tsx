import { Bell, Search } from "lucide-react";
import { DashboardNav } from "@/components/dashboard-nav";
import { SignOutButton } from "@/components/sign-out-button";
import { requireWorkspace } from "@/lib/current-user";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, organization, membership } = await requireWorkspace();
  return <main className="dashboard-layout"><DashboardNav organization={organization} /><section className="dashboard-shell"><header className="dash-topbar"><div className="dash-search"><Search size={16} /><span>Search workspace…</span><kbd>⌘ K</kbd></div><div className="dash-user"><button aria-label="Notifications"><Bell size={18} /></button><span className="user-avatar">{(user.name ?? user.email ?? "U").slice(0, 2).toUpperCase()}</span><div><strong>{user.name ?? "Account"}</strong><small>{membership.role.toLowerCase()}</small></div><SignOutButton /></div></header><div className="dashboard-content">{children}</div></section></main>;
}
