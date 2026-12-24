"use server";

import { randomInt, randomUUID } from "node:crypto";
import { refresh, updateTag } from "next/cache";
import { redirect, unstable_rethrow } from "next/navigation";
import { z } from "zod";
import { requireAuth } from "@/lib/actions/requireAuth";
import {
  revalidateProjectShellPaths,
  revalidateProjectsSidebarPaths,
} from "@/lib/actions/revalidateProjectShellPaths";
import { getProjectActivityTag } from "@/lib/cache/projectActivity";
import { db } from "@/lib/db";
import {
  parseGitURL,
  toIssueTrackerUrl,
  toRepositoryWebUrl,
} from "@/lib/gitProvider";
import { Prisma } from "@/prisma/generated/client";
import type { Project } from "@/prisma/generated/client";

export interface ProjectState {
  error: string | null;
  lastUrl: string;
}

export type ProjectSettingsField =
  "organization" | "name" | "repo_url" | "repo_branch" | "repo_issue_tracker";

export interface ProjectResponse {
  error?: string | null;
  errors?: {
    [K in keyof Project]?: string[];
  };
  /** Submitted values of a rejected form, so that the user can correct them. */
  values?: Partial<Record<ProjectSettingsField, string>>;
}

const repoNameRegex = /^[a-zA-Z0-9._-]{1,100}$/;

function isNameTaken(err: unknown): boolean {
  // The driver adapter nests the constraint inside meta, not in meta.target.
  return (
    err instanceof Prisma.PrismaClientKnownRequestError &&
    err.code === "P2002" &&
    JSON.stringify(err.meta).includes("projects_name_key")
  );
}

function isMissingRow(err: unknown): boolean {
  return (
    err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2025"
  );
}

/** Creates the project under the first of the given names that is free. */
async function createNamedProject(
  names: string[],
  data: Omit<Prisma.ProjectCreateInput, "name">,
): Promise<string> {
  const [name, ...fallbacks] = names;
  try {
    const project = await db.project.create({ data: { ...data, name } });
    return project.id;
  } catch (err) {
    if (fallbacks.length > 0 && isNameTaken(err)) {
      return createNamedProject(fallbacks, data);
    }
    throw err;
  }
}

// Prisma failures are already logged by the client in lib/db.ts, and their
// messages quote the query, so forms only show a generic text.
const CREATE_PROJECT_ERROR = "Could not create the project. Please try again.";
const randomSuffix = () => randomUUID().slice(0, 8);

export async function createProject(
  _prevState: ProjectState,
  formData: FormData,
): Promise<ProjectState> {
  await requireAuth();

  const dataObj: Record<string, string> = {};
  formData.forEach((val, key) => {
    dataObj[key] = val.toString();
  });

  const repository_url = dataObj.repository_url?.trim() || "";

  if (!repository_url) {
    let projectId: string;

    try {
      projectId = await createNamedProject(
        [`project${randomInt(10000)}`, `project-${randomSuffix()}`],
        {},
      );
    } catch (err) {
      unstable_rethrow(err);
      return { error: CREATE_PROJECT_ERROR, lastUrl: "" };
    }

    redirect(`/projects/${projectId}/edit`);
  }

  const parsed = parseGitURL(repository_url);
  if (!parsed) {
    return { error: "Invalid repository URL format.", lastUrl: repository_url };
  }

  const parseSchema = z.object({
    provider: z.string().min(1),
    organization: z.string().min(1),
    repository: z
      .string()
      .regex(
        repoNameRegex,
        "Invalid project name. Must be 1-100 chars (no spaces).",
      ),
  });

  const parseResult = parseSchema.safeParse(parsed);
  if (!parseResult.success) {
    const firstIssue = parseResult.error.issues[0];
    return {
      error: firstIssue?.message || "Invalid repository name or format.",
      lastUrl: repository_url,
    };
  }

  const { provider, organization, repository } = parseResult.data;

  const qualifiedName = `${organization}-${repository}`.replaceAll("/", "-");

  let newProjectId: string;
  try {
    newProjectId = await createNamedProject(
      [repository, qualifiedName, `${qualifiedName}-${randomSuffix()}`],
      {
        organization,
        repo_provider: provider,
        repo_url: toRepositoryWebUrl(repository_url),
        repo_branch: "main",
      },
    );
  } catch (err) {
    unstable_rethrow(err);
    return { error: CREATE_PROJECT_ERROR, lastUrl: repository_url };
  }

  redirect(`/projects/${newProjectId}/edit`);
}

/** An absent field stays undefined and an emptied one becomes null. */
function urlField(normalize: (url: string) => string | null, message: string) {
  return z
    .string()
    .optional()
    .transform((value, ctx) => {
      if (value === undefined) return undefined;
      if (!value.trim()) return null;

      const url = normalize(value);
      if (url === null) ctx.addIssue({ code: "custom", message });
      return url;
    });
}

export async function updateProject(
  _prevState: ProjectResponse,
  formData: FormData,
): Promise<ProjectResponse> {
  await requireAuth();

  const updateProjectSchema = z
    .object({
      // Accept any non-empty string (DB uses string IDs; older records may not be UUIDs)
      projectId: z.string().min(1, "Invalid project ID"),
      organization: z.string().min(1, "organization is required"),
      name: z.string().min(1, "name is required"),
      repo_provider_api_key: z.string().optional(),
      repo_provider_api_secret: z.string().optional(),
      repo_branch: z.string().optional(),
      repo_issue_tracker: urlField(
        toIssueTrackerUrl,
        "repo_issue_tracker must be a valid URL",
      ),
      repo_url: urlField(toRepositoryWebUrl, "repo_url must be a valid URL"),
    })
    // If one credential is provided, ensure the other is too
    .refine(
      (data) =>
        !(
          (data.repo_provider_api_key && !data.repo_provider_api_secret) ||
          (!data.repo_provider_api_key && data.repo_provider_api_secret)
        ),
      {
        message:
          "Both repo_provider_api_key and repo_provider_api_secret must be provided if one is present",
        path: ["repo_provider_api_key", "repo_provider_api_secret"],
      },
    );

  const dataObj: Record<string, string> = {};
  formData.forEach((val, key) => {
    dataObj[key] = val.toString();
  });

  // Provider credentials are deliberately not echoed back to the form.
  const values: ProjectResponse["values"] = {
    organization: dataObj.organization ?? "",
    name: dataObj.name ?? "",
    repo_url: toRepositoryWebUrl(dataObj.repo_url) ?? dataObj.repo_url ?? "",
    repo_branch: dataObj.repo_branch ?? "",
    repo_issue_tracker:
      toIssueTrackerUrl(dataObj.repo_issue_tracker) ??
      dataObj.repo_issue_tracker ??
      "",
  };

  const parsed = updateProjectSchema.safeParse(dataObj);
  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    return { errors: fieldErrors, values };
  }

  const {
    projectId,
    name,
    organization,
    repo_provider_api_key,
    repo_provider_api_secret,
    repo_branch,
    repo_issue_tracker,
    repo_url,
  } = parsed.data;

  const dataForPrisma: Prisma.ProjectUpdateInput = {};

  if (name !== undefined) dataForPrisma.name = name;
  if (organization !== undefined) dataForPrisma.organization = organization;
  if (repo_provider_api_key !== undefined) {
    dataForPrisma.repo_provider_api_key = repo_provider_api_key;
  }
  if (repo_provider_api_secret !== undefined) {
    dataForPrisma.repo_provider_api_secret = repo_provider_api_secret;
  }
  if (repo_branch !== undefined) dataForPrisma.repo_branch = repo_branch;
  if (repo_issue_tracker !== undefined) {
    dataForPrisma.repo_issue_tracker = repo_issue_tracker;
  }
  if (repo_url !== undefined) dataForPrisma.repo_url = repo_url;

  try {
    if (repo_url) {
      const stored = await db.project.findUnique({
        where: { id: projectId },
        select: { repo_url: true },
      });
      // Keep the current provider for an unrecognized host: a self-hosted
      // server would otherwise lose the backtrace links that work today.
      const provider = parseGitURL(repo_url)?.provider;
      if (
        provider &&
        provider !== "unknown" &&
        toRepositoryWebUrl(stored?.repo_url) !== repo_url
      ) {
        dataForPrisma.repo_provider = provider;
      }
    }

    await db.project.update({
      where: { id: projectId },
      data: dataForPrisma,
    });
  } catch (err) {
    unstable_rethrow(err);
    if (isNameTaken(err)) {
      return { errors: { name: ["This name is already in use"] }, values };
    }
    if (isMissingRow(err)) {
      return { error: "This project no longer exists.", values };
    }
    return {
      error: "Could not save the project. Please try again.",
      values,
    };
  }

  // Invalidate and refresh pages that display project data, then redirect back to Edit tab
  revalidateProjectShellPaths(projectId);
  redirect(`/projects/${projectId}`);
}

export async function setProjectPaused(projectId: string, paused: boolean) {
  await requireAuth();

  if (typeof paused !== "boolean") {
    throw new Error("Invalid intake status.");
  }

  try {
    await db.project.update({ where: { id: projectId }, data: { paused } });
  } catch (err) {
    if (isMissingRow(err)) throw new Error("Project not found.");
    throw err;
  }

  // Cache Components mode: ensure project pages and sidebar reflect changes.
  revalidateProjectShellPaths(projectId);
}

export async function deleteProjectNotices(projectId: string) {
  await requireAuth();

  // Lock in ID order like setOccurrencesResolved(), so that deleting while the
  // same notices are being resolved waits instead of deadlocking. One statement,
  // because a Prisma transaction would time out on a large project.
  await db.$executeRaw`
    WITH locked_notices AS MATERIALIZED (
      SELECT id FROM notices WHERE project_id = ${projectId} ORDER BY id FOR UPDATE
    )
    DELETE FROM notices USING locked_notices
    WHERE notices.id = locked_notices.id`;

  updateTag(getProjectActivityTag(projectId));
  revalidateProjectShellPaths(projectId);
  refresh();
}

export async function deleteProject(projectId: string) {
  await requireAuth();

  try {
    await db.project.delete({ where: { id: projectId } });
  } catch (err) {
    // Another tab may have deleted it already, which is the requested outcome.
    if (!isMissingRow(err)) throw err;
  }

  revalidateProjectsSidebarPaths();
  redirect("/projects");
}
