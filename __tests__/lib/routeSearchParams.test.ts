// @vitest-environment node

import { describe, expect, it } from "vitest";
import {
  getSingleSearchParam,
  toNoticeSearchParams,
  toOccurrenceSearchParams,
} from "@/lib/routing/routeSearchParams";

describe("getSingleSearchParam", () => {
  it("returns a scalar value unchanged", () => {
    expect(getSingleSearchParam({ tab: "context" }, "tab")).toBe("context");
  });

  it("returns the first value for repeated query params", () => {
    expect(getSingleSearchParam({ tab: ["params", "chart"] }, "tab")).toBe(
      "params",
    );
  });

  it("returns undefined when the key is missing", () => {
    expect(getSingleSearchParam({}, "tab")).toBeUndefined();
  });
});

describe("toNoticeSearchParams", () => {
  it("normalizes repeated route query values to scalar notice filters", () => {
    expect(
      toNoticeSearchParams({
        filterByEnv: ["production", "staging"],
        searchQuery: ["timeout", "ignored"],
        sortAttr: ["seen_count", "updated_at"],
        sortDir: ["asc", "desc"],
      }),
    ).toEqual({
      filterByEnv: "production",
      searchQuery: "timeout",
      sortAttr: "seen_count",
      sortDir: "asc",
    });
  });
});

describe.each([
  ["toNoticeSearchParams", toNoticeSearchParams, "message"],
  ["toOccurrenceSearchParams", toOccurrenceSearchParams, "kind"],
] as const)("%s validation", (_name, toSearchParams, otherPageSortAttr) => {
  it.each([
    { sortAttr: "bogus", sortDir: "up", status: "bogus", page: "0" },
    { sortAttr: "", sortDir: "", status: "", page: "" },
    { sortAttr: otherPageSortAttr, page: "-1" },
    { sortAttr: "toString", page: "1.5" },
    { page: "2abc" },
  ])("falls back to the defaults for %j", (searchParams) => {
    const result = toSearchParams(searchParams);

    expect(result.sortAttr).toBeUndefined();
    expect(result.sortDir).toBeUndefined();
    expect(result.resolvedFilter).toBeUndefined();
    expect(result.page).toBeUndefined();
  });

  it.each(["unresolved", "resolved", "all"])("keeps status %s", (status) => {
    expect(toSearchParams({ status, page: "12" })).toMatchObject({
      resolvedFilter: status,
      page: 12,
    });
  });
});

describe("toOccurrenceSearchParams", () => {
  it("normalizes repeated route query values to scalar occurrence filters", () => {
    expect(
      toOccurrenceSearchParams({
        searchQuery: ["timeout", "ignored"],
        sortAttr: ["updated_at", "seen_count"],
        sortDir: ["desc", "asc"],
      }),
    ).toEqual({
      searchQuery: "timeout",
      sortAttr: "updated_at",
      sortDir: "desc",
    });
  });
});
