import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { StrictMode } from "react";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import ToggleIntake from "@/components/project/cards/ToggleIntake";

const { refreshMock, setProjectPausedMock } = vi.hoisted(() => ({
  refreshMock: vi.fn(),
  setProjectPausedMock: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    refresh: refreshMock,
  }),
}));

vi.mock("@/lib/actions/projectActions", () => ({
  setProjectPaused: setProjectPausedMock,
}));

describe("ToggleIntake", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  test("updates the switch immediately while the server action is pending", async () => {
    let resolveToggle: (() => void) | undefined;
    setProjectPausedMock.mockImplementation(
      () =>
        new Promise<void>((resolve) => {
          resolveToggle = resolve;
        }),
    );

    render(<ToggleIntake projectId="project-123" isPaused={true} />);

    const toggle = screen.getByRole("switch", { name: /accept data/i });

    expect(toggle.getAttribute("aria-checked")).toBe("false");
    expect(toggle.classList.contains("data-checked:bg-rose-600")).toBe(false);
    expect(toggle.classList.contains("data-unchecked:bg-gray-200")).toBe(false);

    fireEvent.click(toggle);

    expect(toggle.getAttribute("aria-checked")).toBe("true");

    resolveToggle?.();

    await waitFor(() => {
      expect(refreshMock).toHaveBeenCalledTimes(1);
    });
  });

  test("requests the shown state and then follows the refreshed prop", async () => {
    setProjectPausedMock.mockResolvedValue(undefined);
    // This tab still shows Active although another one already paused intake.
    const { rerender } = render(
      <ToggleIntake projectId="project-123" isPaused={false} />,
    );
    const toggle = screen.getByRole("switch", { name: /accept data/i });

    fireEvent.click(toggle);
    expect(setProjectPausedMock).toHaveBeenCalledWith("project-123", true);
    await waitFor(() => {
      expect(refreshMock).toHaveBeenCalledTimes(1);
      expect(toggle.hasAttribute("data-disabled")).toBe(false);
    });

    rerender(<ToggleIntake projectId="project-123" isPaused={true} />);
    expect(toggle.getAttribute("aria-checked")).toBe("false");

    // A later change made elsewhere arrives with the next refresh.
    rerender(<ToggleIntake projectId="project-123" isPaused={false} />);
    expect(toggle.getAttribute("aria-checked")).toBe("true");
    expect(screen.getByText("(Active)")).toBeTruthy();
  });

  test("does not warn when the optimistic state matches refreshed props", async () => {
    setProjectPausedMock.mockResolvedValue(undefined);
    const consoleErrorSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => undefined);

    const { rerender } = render(
      <StrictMode>
        <ToggleIntake projectId="project-123" isPaused={true} />
      </StrictMode>,
    );

    const toggle = screen.getByRole("switch", { name: /accept data/i });

    fireEvent.click(toggle);

    rerender(
      <StrictMode>
        <ToggleIntake projectId="project-123" isPaused={false} />
      </StrictMode>,
    );

    await waitFor(() => {
      expect(refreshMock).toHaveBeenCalled();
    });

    expect(consoleErrorSpy).not.toHaveBeenCalled();
    consoleErrorSpy.mockRestore();
  });

  test("rolls back and surfaces a local error when the mutation fails", async () => {
    setProjectPausedMock.mockRejectedValue(new Error("denied"));
    vi.spyOn(console, "error").mockImplementation(() => undefined);

    render(<ToggleIntake projectId="project-123" isPaused={true} />);

    const toggle = screen.getByRole("switch", { name: /accept data/i });
    fireEvent.click(toggle);

    expect(toggle.getAttribute("aria-checked")).toBe("true");

    await screen.findByRole("alert");

    expect(screen.getByRole("alert").textContent).toBe(
      "Could not update intake status: denied",
    );
    expect(toggle.getAttribute("aria-checked")).toBe("false");
    expect(refreshMock).not.toHaveBeenCalled();
  });
});
