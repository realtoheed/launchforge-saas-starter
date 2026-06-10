import { requireWorkspace } from "@/lib/current-user";

export default async function SettingsPage() {
  const { organization, user } = await requireWorkspace();
  return <><div className="dashboard-heading"><div><span>Workspace</span><h1>Settings</h1><p>Profile and organization configuration surfaces.</p></div></div><div className="settings-stack"><section className="dash-panel form-panel"><h2>Organization profile</h2><form><label>Name<input defaultValue={organization.name} /></label><label>Slug<input defaultValue={organization.slug} /></label><button type="button" className="button primary">Save changes</button></form></section><section className="dash-panel form-panel"><h2>Personal profile</h2><form><label>Name<input defaultValue={user.name ?? ""} /></label><label>Email<input defaultValue={user.email ?? ""} disabled /></label><button type="button" className="button primary">Save profile</button></form></section><section className="dash-panel danger-zone"><h2>Danger zone</h2><p>Destructive actions should require typed confirmation and owner permissions.</p><button className="button danger">Delete organization</button></section></div></>;
}
