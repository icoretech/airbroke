// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from "vitest";

const getSessionMock = vi.fn();
const occurrenceBookmarkCreateManyMock = vi.fn();
const occurrenceBookmarkDeleteManyMock = vi.fn();
const occurrenceFindMock = vi.fn();
const setOccurrencesResolvedMock = vi.fn();
const revalidatePathMock = vi.fn();

vi.mock("@/lib/auth", () => ({
  getAuth: () => ({
    api: {
      getSession: getSessionMock,
    },
  }),
}));

vi.mock("next/headers", () => ({
  headers: vi.fn().mockResolvedValue(new Headers()),
}));

vi.mock("next/cache", () => ({
  revalidatePath: revalidatePathMock,
}));

// The database effects are covered by occurrenceTracking.test.ts.
vi.mock("@/lib/actions/setOccurrencesResolved", () => ({
  setOccurrencesResolved: setOccurrencesResolvedMock,
}));

vi.mock("@/lib/db", () => ({
  db: {
    occurrence: {
      findUniqueOrThrow: (...args: unknown[]) => occurrenceFindMock(...args),
    },
    occurrenceBookmark: {
      createMany: (...args: unknown[]) =>
        occurrenceBookmarkCreateManyMock(...args),
      deleteMany: (...args: unknown[]) =>
        occurrenceBookmarkDeleteManyMock(...args),
    },
  },
}));

describe("occurrence mutations", () => {
  beforeEach(() => {
    getSessionMock.mockReset();
    getSessionMock.mockResolvedValue({ user: { id: "user1" } });
    occurrenceBookmarkCreateManyMock.mockReset();
    occurrenceBookmarkCreateManyMock.mockResolvedValue({});
    occurrenceBookmarkDeleteManyMock.mockReset();
    occurrenceBookmarkDeleteManyMock.mockResolvedValue({});
    occurrenceFindMock.mockReset();
    setOccurrencesResolvedMock.mockReset();
    revalidatePathMock.mockReset();
  });

  it("rejects bookmark creation when the user is unauthorized", async () => {
    getSessionMock.mockResolvedValueOnce(null);
    const { createOccurrenceBookmark } = await import(
      "@/lib/actions/occurrenceActions"
    );

    await expect(createOccurrenceBookmark("occurrence-1")).rejects.toThrow(
      "Unauthorized",
    );
    expect(occurrenceBookmarkCreateManyMock).not.toHaveBeenCalled();
    expect(revalidatePathMock).not.toHaveBeenCalled();
  });

  it("bookmarks an occurrence and revalidates occurrence plus shared bookmark shell paths", async () => {
    const { createOccurrenceBookmark } = await import(
      "@/lib/actions/occurrenceActions"
    );

    await createOccurrenceBookmark("occurrence-1");

    expect(occurrenceBookmarkCreateManyMock).toHaveBeenCalledWith({
      data: {
        user_id: "user1",
        occurrence_id: "occurrence-1",
      },
      skipDuplicates: true,
    });
    expect(revalidatePathMock).toHaveBeenCalledWith(
      "/occurrences/occurrence-1",
    );
    expect(revalidatePathMock).toHaveBeenCalledWith("/projects");
    expect(revalidatePathMock).toHaveBeenCalledWith("/bookmarks");
  });

  it("rejects bookmark removal when the user is unauthorized", async () => {
    getSessionMock.mockResolvedValueOnce(null);
    const { removeOccurrenceBookmark } = await import(
      "@/lib/actions/occurrenceActions"
    );

    await expect(removeOccurrenceBookmark("occurrence-1")).rejects.toThrow(
      "Unauthorized",
    );
    expect(occurrenceBookmarkDeleteManyMock).not.toHaveBeenCalled();
    expect(revalidatePathMock).not.toHaveBeenCalled();
  });

  it("removes a bookmark and revalidates occurrence plus shared bookmark shell paths", async () => {
    const { removeOccurrenceBookmark } = await import(
      "@/lib/actions/occurrenceActions"
    );

    await removeOccurrenceBookmark("occurrence-1");

    expect(occurrenceBookmarkDeleteManyMock).toHaveBeenCalledWith({
      where: {
        occurrence_id: "occurrence-1",
        user_id: "user1",
      },
    });
    expect(revalidatePathMock).toHaveBeenCalledWith(
      "/occurrences/occurrence-1",
    );
    expect(revalidatePathMock).toHaveBeenCalledWith("/projects");
    expect(revalidatePathMock).toHaveBeenCalledWith("/bookmarks");
  });

  it("rejects occurrence resolution when the user is unauthorized", async () => {
    getSessionMock.mockResolvedValueOnce(null);
    const { resolveOccurrence } = await import(
      "@/lib/actions/occurrenceActions"
    );

    await expect(resolveOccurrence("occurrence-1")).rejects.toThrow(
      "Unauthorized",
    );
    expect(setOccurrencesResolvedMock).not.toHaveBeenCalled();
    expect(revalidatePathMock).not.toHaveBeenCalled();
  });

  it("resolves an occurrence and revalidates occurrence, notice, and project shell paths", async () => {
    occurrenceFindMock.mockResolvedValue({
      notice: {
        id: "notice-1",
        project_id: "project-1",
      },
    });
    const { resolveOccurrence } = await import(
      "@/lib/actions/occurrenceActions"
    );

    await resolveOccurrence("occurrence-1");

    expect(setOccurrencesResolvedMock).toHaveBeenCalledWith(
      true,
      expect.objectContaining({ values: ["notice-1"] }),
      expect.objectContaining({ values: ["occurrence-1"] }),
    );
    expect(revalidatePathMock).toHaveBeenCalledWith(
      "/occurrences/occurrence-1",
    );
    expect(revalidatePathMock).toHaveBeenCalledWith("/notices/notice-1");
    expect(revalidatePathMock).toHaveBeenCalledWith("/projects");
    expect(revalidatePathMock).toHaveBeenCalledWith("/bookmarks");
    expect(revalidatePathMock).toHaveBeenCalledWith(
      "/projects/project-1",
      "layout",
    );
    expect(revalidatePathMock).toHaveBeenCalledWith("/projects/project-1");
    expect(revalidatePathMock).toHaveBeenCalledWith("/projects/project-1/edit");
  });

  it("rejects occurrence reinstatement when the user is unauthorized", async () => {
    getSessionMock.mockResolvedValueOnce(null);
    const { reinstateOccurrence } = await import(
      "@/lib/actions/occurrenceActions"
    );

    await expect(reinstateOccurrence("occurrence-1")).rejects.toThrow(
      "Unauthorized",
    );
    expect(setOccurrencesResolvedMock).not.toHaveBeenCalled();
    expect(revalidatePathMock).not.toHaveBeenCalled();
  });

  it("reinstates an occurrence and revalidates occurrence, notice, and project shell paths", async () => {
    occurrenceFindMock.mockResolvedValue({
      notice: {
        id: "notice-1",
        project_id: "project-1",
      },
    });
    const { reinstateOccurrence } = await import(
      "@/lib/actions/occurrenceActions"
    );

    await reinstateOccurrence("occurrence-1");

    expect(setOccurrencesResolvedMock).toHaveBeenCalledWith(
      false,
      expect.objectContaining({ values: ["notice-1"] }),
      expect.objectContaining({ values: ["occurrence-1"] }),
    );
    expect(revalidatePathMock).toHaveBeenCalledWith(
      "/occurrences/occurrence-1",
    );
    expect(revalidatePathMock).toHaveBeenCalledWith("/notices/notice-1");
    expect(revalidatePathMock).toHaveBeenCalledWith("/projects");
    expect(revalidatePathMock).toHaveBeenCalledWith("/bookmarks");
    expect(revalidatePathMock).toHaveBeenCalledWith(
      "/projects/project-1",
      "layout",
    );
    expect(revalidatePathMock).toHaveBeenCalledWith("/projects/project-1");
    expect(revalidatePathMock).toHaveBeenCalledWith("/projects/project-1/edit");
  });
});
