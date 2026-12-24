import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { afterEach, describe, expect, test, vi } from "vitest";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), refresh: vi.fn() }),
}));

vi.mock("@/lib/actions/projectActions", () => ({
  deleteProject: vi.fn(),
  deleteProjectNotices: vi.fn(),
}));

import DangerActions from "@/components/project/cards/DangerActions";
import {
  deleteProject,
  deleteProjectNotices,
} from "@/lib/actions/projectActions";

async function confirm(name: "Delete All Errors" | "Delete Project") {
  render(<DangerActions projectId="project-1" projectName="Sample project" />);
  fireEvent.click(screen.getByRole("button", { name }));
  const dialog = await screen.findByRole("alertdialog");
  fireEvent.click(within(dialog).getByRole("button", { name }));
  return dialog;
}

describe("DangerActions", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  test("closes the dialog once all errors are deleted", async () => {
    vi.mocked(deleteProjectNotices).mockResolvedValueOnce(undefined);
    await confirm("Delete All Errors");

    expect(deleteProjectNotices).toHaveBeenCalledWith("project-1");
    await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
  });

  test("reports a failure inside the open dialog until it is reopened", async () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    vi.mocked(deleteProjectNotices).mockRejectedValueOnce(new Error("denied"));
    const dialog = await confirm("Delete All Errors");

    expect((await within(dialog).findByRole("alert")).textContent).toBe(
      "Could not delete project errors: denied",
    );

    fireEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
    fireEvent.click(screen.getByRole("button", { name: "Delete Project" }));
    const next = await screen.findByRole("alertdialog");
    expect(within(next).queryByRole("alert")).toBeNull();
  });

  test("does not report the redirect after deleting the project", async () => {
    const consoleError = vi
      .spyOn(console, "error")
      .mockImplementation(() => undefined);
    vi.mocked(deleteProject).mockRejectedValueOnce(
      Object.assign(new Error("NEXT_REDIRECT"), {
        digest: "NEXT_REDIRECT;push;/projects;307;",
      }),
    );
    const dialog = await confirm("Delete Project");

    await waitFor(() =>
      expect(
        within(dialog)
          .getByRole("button", { name: "Cancel" })
          .hasAttribute("disabled"),
      ).toBe(false),
    );
    expect(screen.queryByRole("alert")).toBeNull();
    expect(consoleError).not.toHaveBeenCalled();
  });

  test("uses filled semantic destructive triggers with readable labels", () => {
    render(
      <DangerActions projectId="project-1" projectName="Sample project" />,
    );

    for (const name of ["Delete All Errors", "Delete Project"]) {
      const trigger = screen.getByRole("button", { name });
      expect(trigger.classList.contains("bg-destructive-surface")).toBe(true);
      expect(trigger.classList.contains("text-destructive-foreground")).toBe(
        true,
      );
    }
  });

  test("uses semantic muted color for the irreversible-action hint", () => {
    render(
      <DangerActions projectId="project-1" projectName="Sample project" />,
    );

    const hint = screen.getByText(
      "Irreversible operations. Proceed with caution.",
    );

    expect(hint.classList.contains("text-muted-foreground")).toBe(true);
    expect(hint.classList.contains("text-white/70")).toBe(false);
  });
});
