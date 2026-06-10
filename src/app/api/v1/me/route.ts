import { NextResponse } from "next/server";
import { authenticateApiKey } from "@/lib/api-auth";

export async function GET(request: Request) {
  const apiKey = await authenticateApiKey(request);
  if (!apiKey) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({
    user: { id: apiKey.user.id, name: apiKey.user.name, email: apiKey.user.email },
    organization: { id: apiKey.organization.id, name: apiKey.organization.name, slug: apiKey.organization.slug },
  });
}
