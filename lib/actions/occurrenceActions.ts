"use server";

import { revalidatePath } from "next/cache";
import { requireAuth, requireUserId } from "@/lib/actions/requireAuth";
import {
  revalidateProjectShellPaths,
  revalidateProjectsSidebarPaths,
} from "@/lib/actions/revalidateProjectShellPaths";
import { setOccurrencesResolved } from "@/lib/actions/setOccurrencesResolved";
import { db } from "@/lib/db";
import { recordedRequest } from "@/lib/replay/recordedRequest";
import { sendReplay } from "@/lib/replay/sendReplay";
import { Prisma } from "@/prisma/generated/client";

export type ReplayResult =
  | {
      readonly ok: true;
      readonly status: number;
    }
  | {
      readonly ok: false;
      readonly error: string;
      readonly status?: number;
    };

function revalidateOccurrenceMutationPaths(
  occurrenceId: string,
  noticeId: string,
  projectId: string,
) {
  revalidatePath(`/occurrences/${occurrenceId}`);
  revalidatePath(`/notices/${noticeId}`);
  revalidateProjectShellPaths(projectId);
}

function revalidateOccurrenceBookmarkPaths(occurrenceId: string) {
  revalidatePath(`/occurrences/${occurrenceId}`);
  revalidateProjectsSidebarPaths();
}

export async function performReplay(
  occurrenceId: string,
): Promise<ReplayResult> {
  await requireAuth();

  if (typeof occurrenceId !== "string" || !occurrenceId) {
    return { ok: false, error: "Invalid occurrence." };
  }
  const occurrence = await db.occurrence.findUnique({
    where: { id: occurrenceId },
    select: { context: true },
  });
  const request = recordedRequest(occurrence?.context);
  if (!request) {
    return { ok: false, error: "No valid HTTP request was recorded." };
  }

  try {
    const status = await sendReplay(request);
    if (status >= 200 && status < 300) return { ok: true, status };
    return {
      ok: false,
      status,
      error: `HTTP request failed with status ${status}.`,
    };
  } catch {
    return { ok: false, error: "Replay destination blocked or unavailable." };
  }
}

/**
 * Creates an occurrence bookmark for the currently logged-in user.
 */
export async function createOccurrenceBookmark(occurrenceId: string) {
  const userId = await requireUserId();

  // Another tab may have created it already.
  await db.occurrenceBookmark.createMany({
    data: {
      user_id: userId,
      occurrence_id: occurrenceId,
    },
    skipDuplicates: true,
  });

  revalidateOccurrenceBookmarkPaths(occurrenceId);
}

/**
 * Removes an occurrence bookmark for the currently logged-in user.
 */
export async function removeOccurrenceBookmark(occurrenceId: string) {
  const userId = await requireUserId();

  // deleteMany does not fail when another tab has removed it already.
  await db.occurrenceBookmark.deleteMany({
    where: {
      user_id: userId,
      occurrence_id: occurrenceId,
    },
  });

  revalidateOccurrenceBookmarkPaths(occurrenceId);
}

async function setOccurrenceResolved(occurrenceId: string, resolved: boolean) {
  const { notice } = await db.occurrence.findUniqueOrThrow({
    where: { id: occurrenceId },
    select: {
      notice: {
        select: { id: true, project_id: true },
      },
    },
  });

  await setOccurrencesResolved(
    resolved,
    Prisma.sql`id = ${notice.id}`,
    Prisma.sql`occurrences.id = ${occurrenceId}`,
  );

  revalidateOccurrenceMutationPaths(occurrenceId, notice.id, notice.project_id);
}

/**
 * Sets the `resolved_at` timestamp for an occurrence.
 * The PostgreSQL triggers sync the parent notice resolved_at.
 */
export async function resolveOccurrence(occurrenceId: string) {
  await requireAuth();
  await setOccurrenceResolved(occurrenceId, true);
}

/**
 * Clears the `resolved_at` timestamp for an occurrence (reinstate).
 * The PostgreSQL triggers sync the parent notice resolved_at.
 */
export async function reinstateOccurrence(occurrenceId: string) {
  await requireAuth();
  await setOccurrenceResolved(occurrenceId, false);
}
