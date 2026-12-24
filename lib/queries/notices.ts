// lib/queries/notices.ts

import { cache } from "react";
import { db } from "@/lib/db";
import { escapeLike } from "@/lib/queries/escapeLike";
import { getPage } from "@/lib/queries/pagination";
import type { Page } from "@/lib/queries/pagination";
import type { Notice, Prisma, Project } from "@/prisma/generated/client";

type SortAttribute = "env" | "kind" | "updated_at" | "seen_count" | undefined;
type SortDirection = "asc" | "desc" | undefined;
type ResolvedFilter = "unresolved" | "resolved" | "all";

export type NoticeSearchParams = {
  sortDir?: SortDirection;
  sortAttr?: SortAttribute;
  filterByEnv?: string;
  searchQuery?: string;
  resolvedFilter?: ResolvedFilter;
  page?: number;
};

interface NoticeWithProject extends Notice {
  project: Project;
}

function resolvedWhere(filter?: ResolvedFilter): Prisma.NoticeWhereInput {
  switch (filter ?? "unresolved") {
    case "unresolved":
      return { resolved_at: null };
    case "resolved":
      return { resolved_at: { not: null } };
    case "all":
      return {};
  }
}

/**
 * Retrieves one page of Notice records for a given project,
 * optionally filtered by environment or a search query, and sorted by the specified field.
 *
 * @param projectId - The ID of the project
 * @param params - Search and sorting parameters
 * @returns Promise resolving to the page and the total across all pages
 */
export function getNotices(
  projectId: string,
  params: NoticeSearchParams,
): Promise<Page<Notice>> {
  const {
    sortDir = "desc",
    sortAttr = "updated_at",
    filterByEnv,
    searchQuery,
    resolvedFilter,
    page = 1,
  } = params;

  // Conditionally build the where object
  const whereObject: Prisma.NoticeWhereInput = {
    project_id: projectId,
    ...resolvedWhere(resolvedFilter),
    ...(filterByEnv !== undefined &&
      filterByEnv !== "" && { env: filterByEnv }),
    ...(searchQuery && {
      kind: { contains: escapeLike(searchQuery), mode: "insensitive" },
    }),
  };

  return getPage(
    page,
    () => db.notice.count({ where: whereObject }),
    (range) =>
      db.notice.findMany({
        where: whereObject,
        // The id keeps pages stable when many rows share the sort value.
        orderBy: [{ [sortAttr]: sortDir }, { id: sortDir }],
        ...range,
      }),
  );
}

/**
 * Returns the total number of Notices for a given project.
 *
 * @param projectId - The ID of the project
 * @returns Promise resolving to the count of matching notices
 */
export function getNoticesCountByProjectId(projectId: string): Promise<number> {
  return db.notice.count({
    where: {
      project_id: projectId,
    },
  });
}

/**
 * Counts unresolved Notices for every project that has any. One query serves the
 * sidebar and the page of the same request.
 *
 * @returns Promise resolving to a map from project ID to count
 */
export const getUnresolvedNoticeCounts = cache(
  async (): Promise<Map<string, number>> => {
    const counts = await db.notice.groupBy({
      by: ["project_id"],
      where: { resolved_at: null },
      _count: true,
    });
    return new Map(counts.map((row) => [row.project_id, row._count]));
  },
);

/**
 * Retrieves a single Notice by its ID, including the associated Project.
 *
 * @param noticeId - The unique ID of the notice
 * @returns Promise resolving to the Notice record (with project) or null if not found
 */
export function getNoticeById(
  noticeId: string,
): Promise<NoticeWithProject | null> {
  return db.notice.findUnique({
    where: { id: noticeId },
    include: { project: true },
  });
}

/**
 * Retrieves all distinct environment names for Notices in a given project.
 *
 * @param projectId - The ID of the project
 * @returns Promise resolving to an array of distinct environment strings
 */
export async function getNoticeEnvs(projectId: string): Promise<string[]> {
  const result = await db.notice.findMany({
    where: {
      project_id: projectId,
    },
    select: {
      env: true,
    },
    orderBy: {
      env: "asc",
    },
    distinct: ["env"],
  });

  return result.map((n) => n.env);
}

/**
 * Returns the most recent notice updated_at for a project or null if none.
 */
export async function getLastNoticeDateByProjectId(
  projectId: string,
): Promise<Date | null> {
  const n = await db.notice.findFirst({
    where: { project_id: projectId },
    orderBy: { updated_at: "desc" },
    select: { updated_at: true },
  });
  return n?.updated_at ?? null;
}
