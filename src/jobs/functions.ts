import { db } from "@/lib/db";
import { inngest } from "@/lib/inngest";

export const expireInvitations = inngest.createFunction(
  { id: "expire-invitations", name: "Expire old invitations", triggers: { cron: "0 * * * *" } },
  async ({ step }) => {
    const result = await step.run("expire-pending-invitations", () =>
      db.invitation.updateMany({
        where: { status: "PENDING", expiresAt: { lt: new Date() } },
        data: { status: "EXPIRED" },
      }),
    );
    return { expired: result.count };
  },
);

export const cleanupAuditEvents = inngest.createFunction(
  { id: "cleanup-audit-events", name: "Remove old audit events", triggers: { cron: "0 3 * * 0" } },
  async ({ step }) => {
    const cutoff = new Date(Date.now() - 365 * 864e5);
    const result = await step.run("delete-old-events", () => db.auditEvent.deleteMany({ where: { createdAt: { lt: cutoff } } }));
    return { deleted: result.count };
  },
);
