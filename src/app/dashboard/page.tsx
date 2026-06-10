import Link from "next/link";
import { ArrowUpRight, FolderKanban, Plus, Users } from "lucide-react";
import { createProject } from "@/actions/organization";
import { requireWorkspace } from "@/lib/current-user";
import { db } from "@/lib/db";

export default async function DashboardPage() {
  const { user, organization } = await requireWorkspace();
  const [projects, members, events] = await Promise.all([
    db.project.findMany({ where: { organizationId: organization.id }, orderBy: { createdAt: "desc" }, take: 5 }),
    db.membership.count({ where: { organizationId: organization.id } }),
    db.auditEvent.findMany({ where: { organizationId: organization.id }, orderBy: { createdAt: "desc" }, take: 5 }),
  ]);
  return <><div className="dashboard-heading"><div><span>Overview</span><h1>Welcome back, {user.name?.split(" ")[0] ?? "there"}</h1><p>Here is what is happening in {organization.name}.</p></div><button className="button primary" popoverTarget="new-project"><Plus size={16} /> New project</button></div>
    <div className="stat-grid"><article><span className="stat-icon violet"><FolderKanban /></span><small>Total projects</small><strong>{projects.length}</strong><em>Ready for your product data</em></article><article><span className="stat-icon green"><Users /></span><small>Team members</small><strong>{members}</strong><em>Across this workspace</em></article><article><span className="stat-icon blue"><ArrowUpRight /></span><small>Subscription</small><strong>{organization.subscription?.status.toLowerCase() ?? "trialing"}</strong><em>Managed through Stripe</em></article></div>
    <div className="dashboard-grid"><section className="dash-panel"><div className="panel-title"><div><h2>Recent projects</h2><p>Your product modules belong here.</p></div><Link href="/dashboard/projects">View all</Link></div>{projects.length ? <div className="project-list">{projects.map(project => <div key={project.id}><span>{project.name.slice(0, 1)}</span><div><strong>{project.name}</strong><small>{project.description || "No description"}</small></div><time>{project.createdAt.toLocaleDateString()}</time></div>)}</div> : <div className="dashboard-empty"><FolderKanban /><h3>Create your first project</h3><p>This example model shows organization-scoped CRUD and audit logging.</p><button className="button secondary" popoverTarget="new-project">Create project</button></div>}</section><section className="dash-panel"><div className="panel-title"><div><h2>Activity</h2><p>Immutable organization audit events.</p></div><Link href="/dashboard/audit">Open log</Link></div><div className="activity-list">{events.length ? events.map(event => <div key={event.id}><span /><div><strong>{event.action.replaceAll(".", " ")}</strong><small>{event.entityType} · {event.createdAt.toLocaleString()}</small></div></div>) : <div className="dashboard-empty small"><p>Activity appears as your team uses the workspace.</p></div>}</div></section></div>
    <div id="new-project" popover="auto" className="popover-card"><h2>Create project</h2><p>Add a tenant-scoped record to the starter database.</p><form action={createProject}><label>Name<input name="name" required placeholder="Customer portal" /></label><label>Description<textarea name="description" placeholder="What are you building?" /></label><div><button type="button" className="button ghost" popoverTarget="new-project" popoverTargetAction="hide">Cancel</button><button className="button primary">Create project</button></div></form></div>
  </>;
}
