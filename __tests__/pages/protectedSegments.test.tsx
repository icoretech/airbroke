// @vitest-environment node

import { beforeEach, describe, expect, it, vi } from "vitest";

// A forged or expired cookie passes proxy.ts. Next.js streams pages, metadata
// and layouts independently, so each one has to reject the visitor itself.
const mocks = vi.hoisted(() => ({
  query: vi.fn(),
  requireSession: vi.fn(),
}));

vi.mock("server-only", () => ({}));

vi.mock("@/lib/auth/requireSession", () => ({
  requireSession: mocks.requireSession,
}));

vi.mock("@/lib/db", () => {
  const model = new Proxy({}, { get: () => mocks.query });
  return { db: new Proxy({}, { get: () => model }) };
});

const params = Promise.resolve({
  project_id: "p1",
  notice_id: "n1",
  occurrence_id: "o1",
});
const props = {
  params,
  searchParams: Promise.resolve({}),
  children: "protected child",
} as never;

type Segment = (props: never) => unknown;
type LayoutElement = {
  props: { children: { type: Segment; props: never } };
};

/** Detail layouts render their async content inside a Suspense boundary. */
function layoutContent(layout: (props: never) => unknown): Segment {
  return (layoutProps) => {
    const content = (layout(layoutProps) as LayoutElement).props.children;
    return content.type(content.props);
  };
}

const segments: [string, () => Promise<Segment>][] = [
  [
    "/projects page",
    async () => (await import("@/app/projects/page")).default as Segment,
  ],
  [
    "/projects/[id] page",
    async () =>
      (await import("@/app/projects/[project_id]/page")).default as Segment,
  ],
  [
    "/projects/[id] metadata",
    async () =>
      (await import("@/app/projects/[project_id]/page"))
        .generateMetadata as Segment,
  ],
  [
    "/projects/[id] layout",
    async () =>
      layoutContent(
        (await import("@/app/projects/[project_id]/layout")).default,
      ),
  ],
  [
    "/projects/[id]/edit page",
    async () =>
      (await import("@/app/projects/[project_id]/edit/page"))
        .default as Segment,
  ],
  [
    "/notices/[id] page",
    async () =>
      (await import("@/app/notices/[notice_id]/page")).default as Segment,
  ],
  [
    "/notices/[id] metadata",
    async () =>
      (await import("@/app/notices/[notice_id]/page"))
        .generateMetadata as Segment,
  ],
  [
    "/notices/[id] layout",
    async () =>
      layoutContent((await import("@/app/notices/[notice_id]/layout")).default),
  ],
  [
    "/occurrences/[id] page",
    async () =>
      (await import("@/app/occurrences/[occurrence_id]/page"))
        .default as Segment,
  ],
  [
    "/occurrences/[id] metadata",
    async () =>
      (await import("@/app/occurrences/[occurrence_id]/page"))
        .generateMetadata as Segment,
  ],
  [
    "/occurrences/[id] layout",
    async () =>
      layoutContent(
        (await import("@/app/occurrences/[occurrence_id]/layout")).default,
      ),
  ],
  [
    "/bookmarks page",
    async () => (await import("@/app/bookmarks/page")).default as Segment,
  ],
  [
    "RemarkThread",
    async () =>
      (await import("@/components/remark/RemarkThread")).default as Segment,
  ],
  [
    "OccurrencesTable",
    async () =>
      (await import("@/components/notice/OccurrencesTable")).default as Segment,
  ],
  [
    "BookmarksTable",
    async () =>
      (await import("@/components/bookmarks/BookmarksTable"))
        .default as Segment,
  ],
];

describe("protected segments with an invalid session", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.requireSession.mockRejectedValue(new Error("NEXT_REDIRECT"));
    mocks.query.mockResolvedValue(null);
  });

  it.each(segments)("%s rejects before any query", async (_name, load) => {
    const segment = await load();

    await expect((async () => segment(props))()).rejects.toThrow(
      "NEXT_REDIRECT",
    );
    expect(mocks.query).not.toHaveBeenCalled();
  });
});
