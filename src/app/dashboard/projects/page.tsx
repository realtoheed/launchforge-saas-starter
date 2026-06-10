import { FolderKanban } from "lucide-react";
import { createProject } from "@/actions/organization";
import { requireWorkspace } from "@/lib/current-user";
import { db } from "@/lib/db";

export default async function ProjectsPage() {
  const { organization } = await requireWorkspace();
  const projects = await db.project.findMany({ where: { organizationId: organization.id }, orderBy: { updatedAt: "desc" } });
  return <><div className="dashboard-heading"><div><span>Workspace</span><h1>Projects</h1><p>An example tenant-scoped resource ready to replace with your product domain.</p></div></div><div className="resource-layout"><section className="dash-panel"><div className="panel-title"><div><h2>All projects</h2><p>{projects.length} records</p></div></div>{projects.length ? <div className="project-list">{projects.map(project => <div key={project.id}><span>{project.name[0]}</span><div><strong>{project.name}</strong><small>{project.description || "No description"}</small></div><time>{project.updatedAt.toLocaleDateString()}</time></div>)}</div> : <div className="dashboard-empty"><FolderKanban /><h3>No projects yet</h3><p>Create one using the form.</p></div>}</section><section className="dash-panel form-panel"><h2>Create project</h2><form action={createProject}><label>Name<input name="name" required placeholder="Analytics dashboard" /></label><label>Description<textarea name="description" placeholder="Short project summary" /></label><button className="button primary">Create project</button></form></section></div></>;
}
