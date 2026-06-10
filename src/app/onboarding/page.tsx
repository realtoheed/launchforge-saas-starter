import { createWorkspace } from "@/actions/organization";
import { Logo } from "@/components/logo";
import { requireUser } from "@/lib/current-user";

export default async function OnboardingPage() {
  await requireUser();
  return <main className="onboarding"><Logo /><form action={createWorkspace} className="onboarding-card"><span className="eyebrow">One final step</span><h1>Name your workspace</h1><p>Workspaces keep members, billing, data, and permissions isolated.</p><label>Workspace name<input name="name" required placeholder="Acme Inc." autoFocus /></label><button className="button primary full">Create workspace</button></form></main>;
}
