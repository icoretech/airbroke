import type { NoticeSearchParams } from "@/lib/queries/notices";
import type { OccurrenceSearchParams } from "@/lib/queries/occurrences";

export const NOTICE_SORT_ATTRIBUTES = [
  "kind",
  "seen_count",
  "env",
  "updated_at",
] as const;
export const OCCURRENCE_SORT_ATTRIBUTES = ["seen_count", "updated_at"] as const;
const SORT_DIRECTIONS = ["asc", "desc"] as const;
const STATUSES = ["unresolved", "resolved", "all"] as const;

export type RouteSearchParams = Record<string, string | string[] | undefined>;

export function getSingleSearchParam(
  searchParams: RouteSearchParams,
  key: string,
): string | undefined {
  const value = searchParams[key];

  if (Array.isArray(value)) {
    return value[0];
  }

  return value;
}

function getAllowedSearchParam<T extends string>(
  searchParams: RouteSearchParams,
  key: string,
  allowed: readonly T[],
): T | undefined {
  const value = getSingleSearchParam(searchParams, key);
  return allowed.find((candidate) => candidate === value);
}

function getPageSearchParam(
  searchParams: RouteSearchParams,
): number | undefined {
  const value = getSingleSearchParam(searchParams, "page");
  return value && /^[1-9]\d*$/.test(value) ? Number(value) : undefined;
}

// Unknown values become undefined, so the queries and the filter controls fall
// back to the same defaults.
export function toNoticeSearchParams(
  searchParams: RouteSearchParams,
): NoticeSearchParams {
  return {
    filterByEnv: getSingleSearchParam(searchParams, "filterByEnv"),
    searchQuery: getSingleSearchParam(searchParams, "searchQuery"),
    sortAttr: getAllowedSearchParam(
      searchParams,
      "sortAttr",
      NOTICE_SORT_ATTRIBUTES,
    ),
    sortDir: getAllowedSearchParam(searchParams, "sortDir", SORT_DIRECTIONS),
    resolvedFilter: getAllowedSearchParam(searchParams, "status", STATUSES),
    page: getPageSearchParam(searchParams),
  };
}

export function toOccurrenceSearchParams(
  searchParams: RouteSearchParams,
): OccurrenceSearchParams {
  return {
    searchQuery: getSingleSearchParam(searchParams, "searchQuery"),
    sortAttr: getAllowedSearchParam(
      searchParams,
      "sortAttr",
      OCCURRENCE_SORT_ATTRIBUTES,
    ),
    sortDir: getAllowedSearchParam(searchParams, "sortDir", SORT_DIRECTIONS),
    resolvedFilter: getAllowedSearchParam(searchParams, "status", STATUSES),
    page: getPageSearchParam(searchParams),
  };
}
