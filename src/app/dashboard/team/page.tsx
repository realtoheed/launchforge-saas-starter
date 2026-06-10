import { Role } from "@/generated/prisma/enums";
import { inviteMember } from "@/actions/organization";
import { requireWorkspace } from "@/lib/current-user";
import { db } from "@/lib/db";

export default async function TeamPage() {
  const { organization, membership } = await requireWorkspace();
  const [members, invitations] = await Promise.all([
    db.membership.findMany({ where: { organizationId: organization.id }, include: { user: true }, orderBy: { createdAt: "asc" } }),
    db.invitation.findMany({ where: { organizationId: organization.id, status: "PENDING" }, orderBy: { createdAt: "desc" } }),
  ]);
  return <><div className="dashboard-heading"><div><span>Organization</span><h1>Team members</h1><p>Invite teammates and control access with role-based permissions.</p></div></div><div className="resource-layout"><section className="dash-panel"><div className="member-list">{members.map(member => <div key={member.id}><span className="member-avatar">{(member.user.name ?? member.user.email)[0].toUpperCase()}</span><div><strong>{member.user.name ?? "Unnamed user"}</strong><small>{member.user.email}</small></div><b className="role-badge">{member.role.toLowerCase()}</b></div>)}</div>{invitations.length > 0 && <><div className="list-divider">Pending invitations</div><div className="member-list">{invitations.map(invite => <div key={invite.id}><span className="member-avatar pending">✉</span><div><strong>{invite.email}</strong><small>Expires {invite.expiresAt.toLocaleDateString()}</small></div><b className="role-badge">{invite.role.toLowerCase()}</b></div>)}</div></>}</section>{["OWNER","ADMIN"].includes(membership.role) && <section className="dash-panel form-panel"><h2>Invite teammate</h2><form action={inviteMember}><label>Email<input name="email" type="email" required placeholder="teammate@company.com" /></label><label>Role<select name="role" defaultValue={Role.MEMBER}><option value={Role.ADMIN}>Admin</option><option value={Role.MEMBER}>Member</option><option value={Role.VIEWER}>Viewer</option></select></label><button className="button primary">Send invitation</button></form></section>}</div></>;
}
