import { requireWorkspace } from "@/lib/current-user";
import { db } from "@/lib/db";

export default async function AuditPage() {
  const { organization } = await requireWorkspace();
  const events = await db.auditEvent.findMany({ where: { organizationId: organization.id }, include: { user: true }, orderBy: { createdAt: "desc" }, take: 100 });
  return <><div className="dashboard-heading"><div><span>Security</span><h1>Audit log</h1><p>A chronological record of sensitive activity across the organization.</p></div></div><section className="dash-panel table-wrap"><table><thead><tr><th>Event</th><th>Actor</th><th>Entity</th><th>Date</th></tr></thead><tbody>{events.map(event => <tr key={event.id}><td><strong>{event.action}</strong></td><td>{event.user?.email ?? "System"}</td><td>{event.entityType}{event.entityId ? ` · ${event.entityId.slice(0, 8)}` : ""}</td><td>{event.createdAt.toLocaleString()}</td></tr>)}</tbody></table>{!events.length && <div className="dashboard-empty"><p>No audit events yet.</p></div>}</section></>;
}
