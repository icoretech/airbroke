import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, test, vi } from "vitest";
import Pager from "@/components/common/Pager";

const route = vi.hoisted(() => ({ query: "" }));

vi.mock("next/navigation", () => ({
  usePathname: () => "/projects/project-1",
  useSearchParams: () => new URLSearchParams(route.query),
}));

afterEach(cleanup);

function href(name: string) {
  return screen.queryByRole("link", { name })?.getAttribute("href");
}

describe("Pager", () => {
  test("links both neighbours and keeps the filters", () => {
    route.query = "status=all&page=2";
    render(<Pager page={2} total={250} />);

    expect(
      screen.getByRole("navigation", { name: "Pagination" }),
    ).not.toBeNull();
    expect(screen.getByText("Showing 101-200 of 250")).not.toBeNull();
    expect(href("Previous")).toBe("/projects/project-1?status=all");
    expect(href("Next")).toBe("/projects/project-1?status=all&page=3");
  });

  test("disables the control that leads nowhere", () => {
    route.query = "";
    const { rerender } = render(<Pager page={1} total={101} />);
    expect(href("Previous")).toBeUndefined();
    expect(href("Next")).toBe("/projects/project-1?page=2");

    // The page that was read counts, not a page past the end in the URL.
    route.query = "page=99";
    rerender(<Pager page={2} total={101} />);
    expect(screen.getByText("Showing 101-101 of 101")).not.toBeNull();
    expect(href("Previous")).toBe("/projects/project-1");
    expect(href("Next")).toBeUndefined();
  });

  test("stays out of the way when everything fits on one page", () => {
    const { container } = render(<Pager page={1} total={100} />);
    expect(container.innerHTML).toBe("");
  });
});
