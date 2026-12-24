import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import EnvironmentFilter from "@/app/projects/[project_id]/Filter";
import SortDropdown from "@/components/common/SortDropdown";
import StatusFilter from "@/components/notice/StatusFilter";

const DEFAULT_QUERY = "status=resolved&searchQuery=timeout&page=3";
const route = vi.hoisted(() => ({ query: "" }));

vi.mock("next/navigation", () => ({
  usePathname: () => "/notices/sample-notice",
  useSearchParams: () => new URLSearchParams(route.query),
}));

beforeEach(() => {
  route.query = DEFAULT_QUERY;
});
afterEach(cleanup);

describe("StatusFilter", () => {
  test("makes the radio menu item itself the navigable status link", async () => {
    render(<StatusFilter />);
    fireEvent.click(screen.getByRole("button", { name: "Status: Resolved" }));
    const unresolved = await screen.findByRole("menuitemradio", {
      name: "Unresolved",
    });
    expect(unresolved.tagName).toBe("A");
    expect(unresolved.getAttribute("href")).toBe(
      "/notices/sample-notice?searchQuery=timeout",
    );
    expect(unresolved.querySelector("a")).toBeNull();
    expect(
      screen
        .getByRole("menuitemradio", { name: "Resolved" })
        .getAttribute("aria-checked"),
    ).toBe("true");
    expect(
      screen.getByRole("menuitemradio", { name: "All" }).getAttribute("href"),
    ).toBe("/notices/sample-notice?status=all&searchQuery=timeout");
    document.addEventListener("click", (event) => event.preventDefault(), {
      once: true,
    });
    fireEvent.click(unresolved);
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  });
});

describe("StatusFilter with an unknown status", () => {
  test("shows and checks the default that the list falls back to", async () => {
    route.query = "status=bogus";
    render(<StatusFilter />);
    fireEvent.click(screen.getByRole("button", { name: "Status: Unresolved" }));
    const unresolved = await screen.findByRole("menuitemradio", {
      name: "Unresolved",
    });
    expect(unresolved.getAttribute("aria-checked")).toBe("true");
  });
});

describe("SortDropdown", () => {
  test("names the active sort and drops the page from its links", async () => {
    route.query = "sortAttr=kind&sortDir=asc&page=3";
    render(
      <SortDropdown
        attributes={["kind", "updated_at"]}
        defaultAttr="updated_at"
        defaultDir="desc"
      />,
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Sort: kind ascending" }),
    );
    const updatedAt = await screen.findByRole("menuitemradio", {
      name: /updated at/i,
    });
    expect(updatedAt.getAttribute("href")).toBe(
      "/notices/sample-notice?sortAttr=updated_at&sortDir=asc",
    );
  });
});

describe("EnvironmentFilter", () => {
  test("keeps the selected environment in the accessible name", () => {
    route.query = "filterByEnv=production";
    render(<EnvironmentFilter environments={["production", "staging"]} />);
    expect(
      screen.getByRole("button", { name: "Environment: production" }),
    ).not.toBeNull();
  });

  test("composes environment navigation into the radio item", async () => {
    render(<EnvironmentFilter environments={["production", "staging"]} />);
    fireEvent.click(screen.getByRole("button", { name: "Environment: All" }));
    const production = await screen.findByRole("menuitemradio", {
      name: "production",
    });
    expect(production.tagName).toBe("A");
    expect(production.getAttribute("href")).toBe(
      "/notices/sample-notice?status=resolved&searchQuery=timeout&filterByEnv=production",
    );
    expect(
      screen.getByRole("menuitemradio", { name: "All environments" }).tagName,
    ).toBe("A");
    document.addEventListener("click", (event) => event.preventDefault(), {
      once: true,
    });
    fireEvent.click(production);
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  });
});
