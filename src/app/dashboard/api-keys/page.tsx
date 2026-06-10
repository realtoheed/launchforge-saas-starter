import { KeyRound } from "lucide-react";
import { ApiKeyForm } from "@/components/api-key-form";
import { requireWorkspace } from "@/lib/current-user";
import { db } from "@/lib/db";

export default async function ApiKeysPage() {
  const { organization } = await requireWorkspace();
  const keys = await db.apiKey.findMany({ where: { organizationId: organization.id, revokedAt: null }, orderBy: { createdAt: "desc" } });
  return <><div className="dashboard-heading"><div><span>Developer</span><h1>API keys</h1><p>Keys are shown once, stored as SHA-256 hashes, and scoped to this organization.</p></div></div><div className="resource-layout"><section className="dash-panel">{keys.length ? <div className="key-list">{keys.map(key => <div key={key.id}><KeyRound /><div><strong>{key.name}</strong><small>{key.prefix}•••••• · Created {key.createdAt.toLocaleDateString()}</small></div><span>{key.lastUsedAt ? `Used ${key.lastUsedAt.toLocaleDateString()}` : "Never used"}</span></div>)}</div> : <div className="dashboard-empty"><KeyRound /><h3>No API keys</h3><p>Create a key to use the example <code>/api/v1/me</code> endpoint.</p></div>}</section><section className="dash-panel form-panel"><h2>Create API key</h2><p>The secret is displayed once and cannot be recovered later.</p><ApiKeyForm /></section></div></>;
}
