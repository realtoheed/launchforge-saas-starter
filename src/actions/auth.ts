"use server";

import { hash } from "bcryptjs";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { rateLimit } from "@/lib/rate-limit";

export type FormState = { error?: string; success?: string };

const registerSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email(),
  password: z.string().min(8).max(128),
});

export async function register(_: FormState, formData: FormData): Promise<FormState> {
  const parsed = registerSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: parsed.error.issues[0]?.message };
  const email = parsed.data.email.toLowerCase();
  const limit = await rateLimit(`register:${email}`);
  if (!limit.success) return { error: "Too many attempts. Try again shortly." };
  if (await db.user.findUnique({ where: { email } })) return { error: "An account already exists for this email." };

  const slugBase = parsed.data.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "workspace";
  const slug = `${slugBase}-${crypto.randomUUID().slice(0, 6)}`;
  await db.$transaction(async (tx) => {
    const user = await tx.user.create({
      data: { name: parsed.data.name, email, passwordHash: await hash(parsed.data.password, 12) },
    });
    await tx.organization.create({
      data: {
        name: `${parsed.data.name}'s workspace`,
        slug,
        memberships: { create: { userId: user.id, role: "OWNER" } },
        subscription: { create: { status: "TRIALING" } },
        auditEvents: { create: { userId: user.id, action: "organization.created", entityType: "organization" } },
      },
    });
  });
  redirect("/login?registered=1");
}
