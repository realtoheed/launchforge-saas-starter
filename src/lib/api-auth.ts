import { db } from "@/lib/db";
import { hashToken } from "@/lib/crypto";
import { rateLimit } from "@/lib/rate-limit";

export async function authenticateApiKey(request: Request) {
  const token = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!token?.startsWith("lf_")) return null;
  const apiKey = await db.apiKey.findUnique({
    where: { hash: hashToken(token) },
    include: { organization: true, user: true },
  });
  if (!apiKey || apiKey.revokedAt || (apiKey.expiresAt && apiKey.expiresAt < new Date())) return null;
  const limit = await rateLimit(`api:${apiKey.id}`);
  if (!limit.success) return null;
  await db.apiKey.update({ where: { id: apiKey.id }, data: { lastUsedAt: new Date() } });
  return apiKey;
}
