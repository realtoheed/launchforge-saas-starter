import { NextResponse } from "next/server";
import { z } from "zod";
import { Role } from "@/generated/prisma/enums";
import { audit } from "@/lib/audit";
import { createApiKey } from "@/lib/crypto";
import { requireWorkspace } from "@/lib/current-user";
import { db } from "@/lib/db";
import { atLeast } from "@/lib/permissions";

export async function POST(request: Request) {
  const { user, membership, organization } = await requireWorkspace();
  if (!atLeast(membership.role, Role.ADMIN)) return NextResponse.json({ error: "Insufficient permissions" }, { status: 403 });
  const parsed = z.object({ name: z.string().min(2).max(60) }).safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Enter a valid key name" }, { status: 400 });
  const key = createApiKey();
  const record = await db.apiKey.create({
    data: { name: parsed.data.name, prefix: key.prefix, hash: key.hash, userId: user.id, organizationId: organization.id },
  });
  await audit({ action: "api_key.created", entityType: "api_key", entityId: record.id, organizationId: organization.id, userId: user.id, metadata: { name: record.name, prefix: record.prefix } });
  return NextResponse.json({ secret: key.secret });
}
