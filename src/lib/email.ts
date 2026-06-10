import "server-only";
import { Resend } from "resend";
import { env } from "@/lib/env";

const resend = env.RESEND_API_KEY ? new Resend(env.RESEND_API_KEY) : null;

export async function sendInvitationEmail(input: {
  email: string;
  inviterName: string;
  organizationName: string;
  inviteUrl: string;
}) {
  if (!resend) {
    console.info("[email:preview]", input);
    return { id: "development-preview" };
  }

  const { data, error } = await resend.emails.send({
    from: env.EMAIL_FROM,
    to: input.email,
    subject: `Join ${input.organizationName} on LaunchForge`,
    html: `<div style="font-family:system-ui;max-width:560px;margin:auto">
      <h1>You have been invited</h1>
      <p>${input.inviterName} invited you to join <strong>${input.organizationName}</strong>.</p>
      <p><a href="${input.inviteUrl}" style="display:inline-block;padding:12px 18px;background:#5b5bd6;color:white;border-radius:8px;text-decoration:none">Accept invitation</a></p>
      <p>This invitation expires in 7 days.</p>
    </div>`,
  });
  if (error) throw error;
  return data;
}
