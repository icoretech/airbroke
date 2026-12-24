// lib/actions/noticeActions.ts

"use server";

import { revalidatePath } from "next/cache";
import { requireAuth } from "@/lib/actions/requireAuth";
import { revalidateProjectShellPaths } from "@/lib/actions/revalidateProjectShellPaths";
import { setOccurrencesResolved } from "@/lib/actions/setOccurrencesResolved";
import { Prisma } from "@/prisma/generated/client";

function revalidateNoticeMutationPaths(projectId: string, noticeIds: string[]) {
  revalidateProjectShellPaths(projectId);
  for (const noticeId of noticeIds) {
    revalidatePath(`/notices/${noticeId}`);
  }
}

/**
 * Resolves all unresolved occurrences under a notice.
 * The PostgreSQL triggers will auto-resolve the notice.
 */
export async function resolveAllOccurrences(
  noticeId: string,
  projectId: string,
) {
  await requireAuth();

  await setOccurrencesResolved(true, Prisma.sql`id = ${noticeId}`);

  revalidateNoticeMutationPaths(projectId, [noticeId]);
}

/**
 * Reinstates all resolved occurrences under a notice.
 * The PostgreSQL triggers will auto-reinstate the notice.
 */
export async function reinstateAllOccurrences(
  noticeId: string,
  projectId: string,
) {
  await requireAuth();

  await setOccurrencesResolved(false, Prisma.sql`id = ${noticeId}`);

  revalidateNoticeMutationPaths(projectId, [noticeId]);
}

/**
 * Resolves all occurrences under multiple notices at once.
 */
export async function resolveSelectedNotices(
  noticeIds: string[],
  projectId: string,
) {
  await requireAuth();

  await setOccurrencesResolved(true, Prisma.sql`id = ANY(${noticeIds})`);

  revalidateNoticeMutationPaths(projectId, noticeIds);
}

/**
 * Resolves all occurrences under all notices for a project,
 * optionally scoped to an environment.
 */
export async function resolveAllByProjectEnv(projectId: string, env?: string) {
  await requireAuth();

  await setOccurrencesResolved(
    true,
    env
      ? Prisma.sql`project_id = ${projectId} AND env = ${env}`
      : Prisma.sql`project_id = ${projectId}`,
  );

  // One call for the whole route: revalidatePath per notice gets slow with
  // thousands of notices.
  revalidateProjectShellPaths(projectId);
  revalidatePath("/notices/[notice_id]", "page");
}
