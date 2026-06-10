import "server-only";
import { headers } from "next/headers";
import { db } from "@/lib/db";
import type { Prisma } from "@/generated/prisma/client";

type AuditInput = {
  action: string;
  entityType: string;
  entityId?: string;
  metadata?: Record<string, unknown>;
  userId?: string;
  organizationId: string;
};

export async function audit(input: AuditInput) {
  const requestHeaders = await headers();
  return db.auditEvent.create({
    data: {
      ...input,
      metadata: input.metadata as Prisma.InputJsonValue | undefined,
      ipAddress: requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim(),
      userAgent: requestHeaders.get("user-agent"),
    },
  });
}
