"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { Role } from "@/generated/prisma/enums";
import { audit } from "@/lib/audit";
import { createApiKey, createToken } from "@/lib/crypto";
import { requireWorkspace } from "@/lib/current-user";
import { db } from "@/lib/db";
import { sendInvitationEmail } from "@/lib/email";
import { env } from "@/lib/env";
import { atLeast } from "@/lib/permissions";

const inviteSchema = z.object({ email: z.string().email(), role: z.nativeEnum(Role) });
const projectSchema = z.object({ name: z.string().min(2).max(80), description: z.string().max(500).optional() });

export async function inviteMember(formData: FormData) {
  const { user, membership, organization } = await requireWorkspace();
  if (!atLeast(membership.role, Role.ADMIN)) throw new Error("Insufficient permissions");
  const parsed = inviteSchema.parse(Object.fromEntries(formData));
  const token = createToken();
  const invitation = await db.invitation.create({
    data: {
      email: parsed.email.toLowerCase(),
      role: parsed.role,
      token,
      expiresAt: new Date(Date.now() + 7 * 864e5),
      organizationId: organization.id,
      invitedById: user.id,
    },
  });
  await Promise.all([
    sendInvitationEmail({
      email: invitation.email,
      inviterName: user.name ?? user.email ?? "A teammate",
      organizationName: organization.name,
      inviteUrl: `${env.NEXT_PUBLIC_APP_URL}/invite/${token}`,
    }),
    audit({ action: "member.invited", entityType: "invitation", entityId: invitation.id, organizationId: organization.id, userId: user.id, metadata: { email: invitation.email, role: invitation.role } }),
  ]);
  revalidatePath("/dashboard/team");
}

export async function createProject(formData: FormData) {
  const { user, organization } = await requireWorkspace();
  const parsed = projectSchema.parse(Object.fromEntries(formData));
  const project = await db.project.create({ data: { ...parsed, organizationId: organization.id } });
  await audit({ action: "project.created", entityType: "project", entityId: project.id, organizationId: organization.id, userId: user.id });
  revalidatePath("/dashboard");
}

export async function issueApiKey(formData: FormData): Promise<void> {
  const { user, membership, organization } = await requireWorkspace();
  if (!atLeast(membership.role, Role.ADMIN)) throw new Error("Insufficient permissions");
  const name = z.string().min(2).max(60).parse(formData.get("name"));
  const key = createApiKey();
  await db.apiKey.create({ data: { name, prefix: key.prefix, hash: key.hash, userId: user.id, organizationId: organization.id } });
  await audit({ action: "api_key.created", entityType: "api_key", organizationId: organization.id, userId: user.id, metadata: { name, prefix: key.prefix } });
  console.info(`[api-key:${name}] ${key.secret}`);
  revalidatePath("/dashboard/api-keys");
}

export async function createWorkspace(formData: FormData) {
  const user = (await import("@/lib/current-user")).requireUser();
  const currentUser = await user;
  const name = z.string().min(2).max(80).parse(formData.get("name"));
  const slugBase = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  await db.organization.create({
    data: {
      name,
      slug: `${slugBase}-${crypto.randomUUID().slice(0, 6)}`,
      memberships: { create: { userId: currentUser.id, role: Role.OWNER } },
      subscription: { create: { status: "TRIALING" } },
    },
  });
  const { redirect } = await import("next/navigation");
  redirect("/dashboard");
}

export async function acceptInvitation(token: string) {
  const user = await (await import("@/lib/current-user")).requireUser();
  const invitation = await db.invitation.findUnique({ where: { token } });
  if (!invitation || invitation.status !== "PENDING" || invitation.expiresAt < new Date()) throw new Error("Invitation is invalid or expired");
  if (user.email?.toLowerCase() !== invitation.email.toLowerCase()) throw new Error("Sign in with the invited email address");
  await db.$transaction([
    db.membership.upsert({
      where: { userId_organizationId: { userId: user.id, organizationId: invitation.organizationId } },
      create: { userId: user.id, organizationId: invitation.organizationId, role: invitation.role },
      update: { role: invitation.role },
    }),
    db.invitation.update({ where: { id: invitation.id }, data: { status: "ACCEPTED" } }),
  ]);
  const { redirect } = await import("next/navigation");
  redirect("/dashboard");
}
