import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import TopbarSearch from "@/components/layout/TopbarSearch";

const { pushMock, routeState } = vi.hoisted(() => ({
  pushMock: vi.fn(),
  routeState: {
    pathname: "/projects/project-1",
    searchParams: new URLSearchParams(),
  },
}));

vi.mock("next/navigation", () => ({
  usePathname: () => routeState.pathname,
  useRouter: () => ({ push: pushMock }),
  useSearchParams: () => routeState.searchParams,
}));

let settleNavigations: (() => void)[] = [];

function commit(searchQuery?: string) {
  routeState.searchParams = new URLSearchParams(
    searchQuery ? { searchQuery } : {},
  );
}

async function settle() {
  await act(async () => {
    for (const resolve of settleNavigations) resolve();
  });
}

describe("TopbarSearch", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    // A navigation stays pending until the test settles it, as in the router.
    settleNavigations = [];
    pushMock.mockReset();
    pushMock.mockImplementation(
      () => new Promise<void>((resolve) => settleNavigations.push(resolve)),
    );
    routeState.pathname = "/projects/project-1";
    routeState.searchParams = new URLSearchParams();
  });

  afterEach(async () => {
    // React waits for every pending transition, also from an earlier test.
    await settle();
    cleanup();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  test("preserves continued typing when an earlier search navigation completes", () => {
    const { rerender } = render(<TopbarSearch placeholder="Search notices" />);
    const input = screen.getByRole("searchbox", { name: "Search notices" });

    fireEvent.change(input, { target: { value: "alpha" } });
    vi.advanceTimersByTime(400);
    fireEvent.change(input, { target: { value: "alphabet" } });

    routeState.searchParams = new URLSearchParams({ searchQuery: "alpha" });
    rerender(<TopbarSearch placeholder="Search notices" />);

    expect(screen.getByRole<HTMLInputElement>("searchbox").value).toBe(
      "alphabet",
    );
    expect(screen.getByRole("searchbox").hasAttribute("disabled")).toBe(false);
    expect(console.error).not.toHaveBeenCalled();
  });

  test("clears the field when a link drops the search on the same page", () => {
    const { rerender } = render(<TopbarSearch />);
    const input = screen.getByRole<HTMLInputElement>("searchbox");

    fireEvent.change(input, { target: { value: "alpha" } });
    vi.advanceTimersByTime(400);
    routeState.searchParams = new URLSearchParams({ searchQuery: "alpha" });
    rerender(<TopbarSearch />);
    expect(input.value).toBe("alpha");

    // Typed, but not sent yet, when the link is followed.
    fireEvent.change(input, { target: { value: "alphabet" } });
    pushMock.mockReset();
    routeState.searchParams = new URLSearchParams({ status: "all" });
    rerender(<TopbarSearch />);
    vi.advanceTimersByTime(400);

    expect(input.value).toBe("");
    expect(pushMock).not.toHaveBeenCalled();
  });

  test("keeps the latest term while two searches complete in turn", () => {
    const { rerender } = render(<TopbarSearch />);
    const input = screen.getByRole<HTMLInputElement>("searchbox");

    fireEvent.change(input, { target: { value: "al" } });
    vi.advanceTimersByTime(400);
    fireEvent.change(input, { target: { value: "alpha" } });
    vi.advanceTimersByTime(400);

    for (const searchQuery of ["al", "alpha"]) {
      routeState.searchParams = new URLSearchParams({ searchQuery });
      rerender(<TopbarSearch />);
      expect(input.value).toBe("alpha");
    }
  });

  test.each([
    ["nothing", ["zzz", "", "zzz"], undefined],
    ["the same term", ["", "zzz"], "zzz"],
  ])(
    "clears the field after a term was retyped while %s was shown",
    async (_label, typed, shown) => {
      commit(shown);
      const { rerender } = render(<TopbarSearch />);
      const input = screen.getByRole<HTMLInputElement>("searchbox");

      for (const value of typed) {
        fireEvent.change(input, { target: { value } });
        act(() => vi.advanceTimersByTime(400));
      }
      // Only the last of the navigations reaches the URL.
      commit("zzz");
      rerender(<TopbarSearch />);
      await settle();
      expect(input.value).toBe("zzz");

      commit();
      rerender(<TopbarSearch />);

      expect(input.value).toBe("");
    },
  );

  test("starts a new search at the first page", () => {
    routeState.searchParams = new URLSearchParams({ status: "all", page: "4" });
    render(<TopbarSearch />);

    fireEvent.change(screen.getByRole("searchbox"), {
      target: { value: "alpha" },
    });
    vi.advanceTimersByTime(400);

    expect(pushMock).toHaveBeenCalledWith(
      "/projects/project-1?status=all&searchQuery=alpha",
    );
  });
});
