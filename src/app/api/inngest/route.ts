import { serve } from "inngest/next";
import { inngest } from "@/lib/inngest";
import { cleanupAuditEvents, expireInvitations } from "@/jobs/functions";

export const { GET, POST, PUT } = serve({
  client: inngest,
  functions: [expireInvitations, cleanupAuditEvents],
});
