import { acceptInvitation } from "@/actions/organization";
import { Logo } from "@/components/logo";
import { requireUser } from "@/lib/current-user";
import { db } from "@/lib/db";

export default async function InvitePage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  await requireUser();
  const invite = await db.invitation.findUnique({ where: { token }, include: { organization: true, invitedBy: true } });
  if (!invite) return <main className="onboarding"><Logo /><div className="onboarding-card"><h1>Invitation not found</h1><p>Ask the workspace owner to send a new invitation.</p></div></main>;
  return <main className="onboarding"><Logo /><form action={acceptInvitation.bind(null, token)} className="onboarding-card"><span className="eyebrow">Team invitation</span><h1>Join {invite.organization.name}</h1><p>{invite.invitedBy.name ?? invite.invitedBy.email} invited you as a {invite.role.toLowerCase()}.</p><button className="button primary full">Accept invitation</button></form></main>;
}
