// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from "vitest";

// The database effects are covered by occurrenceTracking.test.ts.
const getSessionMock = vi.fn();
const setOccurrencesResolvedMock = vi.fn();
const revalidatePathMock = vi.fn();

vi.mock("@/lib/actions/setOccurrencesResolved", () => ({
  setOccurrencesResolved: setOccurrencesResolvedMock,
}));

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

const {
  reinstateAllOccurrences,
  resolveAllByProjectEnv,
  resolveAllOccurrences,
  resolveSelectedNotices,
} = await import("@/lib/actions/noticeActions");

describe("noticeActions", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    getSessionMock.mockResolvedValue({ user: { id: "user1" } });
  });

  it.each([
    ["resolveAllOccurrences", () => resolveAllOccurrences("n1", "proj1")],
    ["reinstateAllOccurrences", () => reinstateAllOccurrences("n1", "proj1")],
    ["resolveSelectedNotices", () => resolveSelectedNotices(["n1"], "proj1")],
    ["resolveAllByProjectEnv", () => resolveAllByProjectEnv("proj1")],
  ])("%s rejects unauthorized users", async (_name, action) => {
    getSessionMock.mockResolvedValue(null);

    await expect(action()).rejects.toThrow("Unauthorized");
    expect(setOccurrencesResolvedMock).not.toHaveBeenCalled();
    expect(revalidatePathMock).not.toHaveBeenCalled();
  });

  it("revalidates the notice and project shell paths after resolving a notice", async () => {
    await resolveAllOccurrences("notice1", "proj1");

    expect(setOccurrencesResolvedMock).toHaveBeenCalledTimes(1);
    expect(revalidatePathMock).toHaveBeenCalledWith("/projects");
    expect(revalidatePathMock).toHaveBeenCalledWith("/bookmarks");
    expect(revalidatePathMock).toHaveBeenCalledWith(
      "/projects/proj1",
      "layout",
    );
    expect(revalidatePathMock).toHaveBeenCalledWith("/projects/proj1");
    expect(revalidatePathMock).toHaveBeenCalledWith("/projects/proj1/edit");
    expect(revalidatePathMock).toHaveBeenCalledWith("/notices/notice1");
  });

  it("revalidates the notice after reinstating it", async () => {
    await reinstateAllOccurrences("notice1", "proj1");

    expect(revalidatePathMock).toHaveBeenCalledWith("/notices/notice1");
  });

  it("revalidates every selected notice", async () => {
    await resolveSelectedNotices(["n1", "n2"], "proj1");

    expect(revalidatePathMock).toHaveBeenCalledWith("/notices/n1");
    expect(revalidatePathMock).toHaveBeenCalledWith("/notices/n2");
  });

  it("revalidates the notice route once after resolving a whole project", async () => {
    await resolveAllByProjectEnv("proj1", "production");

    expect(
      revalidatePathMock.mock.calls.filter(([path]) =>
        String(path).startsWith("/notices/"),
      ),
    ).toEqual([["/notices/[notice_id]", "page"]]);
    expect(revalidatePathMock).toHaveBeenCalledWith("/projects/proj1");
  });
});
