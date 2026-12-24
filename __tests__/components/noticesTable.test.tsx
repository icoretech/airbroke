import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, test, vi } from "vitest";

vi.mock("@/lib/queries/notices", () => ({
  getNotices: vi.fn(async () => ({ rows: [], total: 0, page: 1 })),
}));
vi.mock("@/components/notice/ResolveNoticeButton", () => ({
  default: () => <button type="button">Resolve</button>,
}));

import NoticesTable from "@/components/notice/NoticesTable";
import { getNotices } from "@/lib/queries/notices";

test("exposes the notices beyond the current page", async () => {
  vi.mocked(getNotices).mockResolvedValueOnce({
    rows: [
      {
        id: "notice-1",
        project_id: "project-1",
        env: "production",
        kind: "RuntimeError",
        seen_count: BigInt(1),
        created_at: new Date("2026-01-01T00:00:00.000Z"),
        updated_at: new Date("2026-01-02T00:00:00.000Z"),
        resolved_at: null,
      },
    ],
    total: 101,
    page: 1,
  });
  const html = renderToStaticMarkup(
    await NoticesTable({ projectId: "project-1", searchParams: {} }),
  );
  const document = new DOMParser().parseFromString(html, "text/html");
  const pager = document.querySelector('nav[aria-label="Pagination"]');

  expect(pager?.textContent).toContain("Showing 1-100 of 101");
  expect(pager?.querySelector("a")?.textContent).toBe("Next");
});

describe("NoticesTable empty states", () => {
  test.each([
    { searchParams: {}, title: "No unresolved notices", action: true },
    {
      searchParams: { resolvedFilter: "resolved" as const },
      title: "No resolved notices",
      action: true,
    },
    {
      searchParams: { resolvedFilter: "all" as const },
      title: "No notices yet",
      action: false,
    },
    {
      searchParams: { searchQuery: "missing" },
      title: "No matching notices",
      action: true,
    },
    {
      searchParams: { filterByEnv: "staging" },
      title: "No matching notices",
      action: true,
    },
  ])(
    "shows $title with a usable recovery route",
    async ({ searchParams, title, action }) => {
      const html = renderToStaticMarkup(
        await NoticesTable({ projectId: "project-1", searchParams }),
      );
      const document = new DOMParser().parseFromString(html, "text/html");
      expect(
        document.querySelector('[data-slot="empty-title"]')?.textContent,
      ).toBe(title);
      expect(
        document.querySelector('a[href="/projects/project-1/edit"]')
          ?.textContent,
      ).toBe("Configure SDKs");
      expect(
        Boolean(
          document.querySelector('a[href="/projects/project-1?status=all"]'),
        ),
      ).toBe(action);
      expect(document.querySelector("ul")).toBeNull();
    },
  );
});
