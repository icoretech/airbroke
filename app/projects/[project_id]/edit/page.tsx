// app/projects/[project_id]/edit/page.tsx

import { notFound } from "next/navigation";
import EditForm from "@/components/project/EditForm";
import Overview from "@/components/project/Overview";
import { requireSession } from "@/lib/auth/requireSession";
import { toIssueTrackerUrl, toRepositoryWebUrl } from "@/lib/gitProvider";
import { getProjectById } from "@/lib/queries/projects";

export default async function ProjectEditPage(
  props: PageProps<"/projects/[project_id]/edit">,
) {
  await requireSession();
  const params = await props.params;

  const project = await getProjectById(params.project_id);
  if (!project) {
    notFound();
  }

  const settings = {
    id: project.id,
    organization: project.organization,
    name: project.name,
    repo_url: toRepositoryWebUrl(project.repo_url),
    repo_branch: project.repo_branch,
    repo_issue_tracker: toIssueTrackerUrl(project.repo_issue_tracker),
  };

  return (
    <div className="pb-8">
      {/* Overview includes Activity, Health, Quick Actions, Integrations, Danger Zone; Repository slot overridden by EditForm */}
      <Overview
        project={project}
        repositoryOverride={
          // Next keeps this route mounted while hidden, so saved settings must
          // remount the uncontrolled inputs.
          <EditForm
            key={JSON.stringify(settings)}
            project={settings}
            vertical
            bare
          />
        }
      />
    </div>
  );
}
