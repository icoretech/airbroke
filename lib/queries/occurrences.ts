// lib/queries/occurrences.ts

import { cache } from "react";
import { db } from "@/lib/db";
import { escapeLike } from "@/lib/queries/escapeLike";
import { HOURLY_OCCURRENCE_BUCKETS } from "@/lib/queries/hourlyOccurrenceWindow";
import { getPage } from "@/lib/queries/pagination";
import { cachedProjectChartOccurrencesData } from "@/lib/queries/projectChartOccurrences";
import type { Page } from "@/lib/queries/pagination";
import type {
  Notice,
  Occurrence,
  Prisma,
  Project,
} from "@/prisma/generated/client";

type SortAttribute = "seen_count" | "updated_at" | undefined;
type SortDirection = "asc" | "desc" | undefined;
type ResolvedFilter = "unresolved" | "resolved" | "all";

export type OccurrenceSearchParams = {
  sortDir?: SortDirection;
  sortAttr?: SortAttribute;
  searchQuery?: string;
  resolvedFilter?: ResolvedFilter;
  page?: number;
};

// Lists leave out the JSON payload columns, which can hold megabytes per page.
const occurrenceListSelect = {
  id: true,
  message: true,
  seen_count: true,
  resolved_at: true,
  created_at: true,
  updated_at: true,
  notice: { select: { kind: true, env: true } },
} satisfies Prisma.OccurrenceSelect;

type OccurrenceListItem = Prisma.OccurrenceGetPayload<{
  select: typeof occurrenceListSelect;
}>;

/**
 * An Occurrence that includes its parent Notice,
 * and that Notice's associated Project.
 */
interface OccurrenceWithNoticeAndProject extends Occurrence {
  notice: Notice & { project: Project };
}

function resolvedWhere(filter?: ResolvedFilter): Prisma.OccurrenceWhereInput {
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
 * Retrieves one page of Occurrences belonging to a specific Notice,
 * optionally filtered and sorted by params.
 *
 * @param noticeId - The ID of the notice
 * @param params - Search, sorting and page options
 * @returns Promise resolving to the page and the total across all pages
 */
export function getOccurrences(
  noticeId: string,
  params: OccurrenceSearchParams,
): Promise<Page<OccurrenceListItem>> {
  const {
    sortDir = "desc",
    sortAttr = "updated_at",
    searchQuery,
    resolvedFilter,
    page = 1,
  } = params;

  const whereObject: Prisma.OccurrenceWhereInput = {
    notice_id: noticeId,
    ...resolvedWhere(resolvedFilter),
    ...(searchQuery
      ? {
          message: {
            contains: escapeLike(searchQuery),
            mode: "insensitive",
          },
        }
      : {}),
  };

  return getPage(
    page,
    () => db.occurrence.count({ where: whereObject }),
    (range) =>
      db.occurrence.findMany({
        where: whereObject,
        // The id keeps pages stable when many rows share the sort value.
        orderBy: [{ [sortAttr]: sortDir }, { id: sortDir }],
        select: occurrenceListSelect,
        ...range,
      }),
  );
}

/**
 * Returns the total number of Occurrences for a given Project ID, based on related Notice records.
 *
 * @param projectId - The ID of the project
 * @returns Promise resolving to the count of matching occurrences
 */
export function getOccurrencesCountByProjectId(
  projectId: string,
): Promise<number> {
  return db.occurrence.count({
    where: {
      notice: {
        project_id: projectId,
      },
    },
  });
}

/**
 * Retrieves a single Occurrence by ID, including its parent Notice and Project.
 * The metadata, the page and its tabs share one read per request.
 *
 * @param occurrenceId - The ID of the occurrence
 * @returns Promise resolving to the Occurrence (with Notice & Project) or null if not found
 */
export const getOccurrenceById = cache(
  (occurrenceId: string): Promise<OccurrenceWithNoticeAndProject | null> =>
    db.occurrence.findUnique({
      where: { id: occurrenceId },
      include: {
        notice: {
          include: {
            project: true,
          },
        },
      },
    }),
);

/**
 * Returns the average hourly occurrence rate over the last 14 days
 * for a given Project, from the cached data behind the project chart.
 *
 * @param projectId - The ID of the project
 * @returns Promise resolving to an integer (rounded) of occurrences per hour
 */
export async function getHourlyOccurrenceRateForLast14Days(
  projectId: string,
): Promise<number> {
  const chartData = await cachedProjectChartOccurrencesData(projectId);
  const totalOccurrences = chartData.reduce(
    (total, point) => total + point.count,
    0,
  );

  return Math.round(totalOccurrences / HOURLY_OCCURRENCE_BUCKETS);
}
