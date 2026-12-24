import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { startCaptureServer } from "@/__tests__/helpers/captureServer";
import TestZone from "@/components/project/TestZone";

const refreshMock = vi.hoisted(() => vi.fn());
const sendAirbrakeNodeExceptionMock = vi.hoisted(() => vi.fn());
const sendSentryNodeExceptionMock = vi.hoisted(() => vi.fn());

vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh: refreshMock }),
}));

vi.mock("@/lib/actions/airbrakeActions", () => ({
  sendAirbrakeNodeException: sendAirbrakeNodeExceptionMock,
}));

vi.mock("@/lib/actions/sentryActions", () => ({
  sendSentryNodeException: sendSentryNodeExceptionMock,
}));

// Vitest's jsdom environment exposes its instance under this name.
declare const jsdom: { reconfigure: (options: { url: string }) => void };

const project = { id: "project-123", api_key: "projectkey" };
const actions = {
  airbrakeBrowser: 0,
  airbrakeNode: 1,
  sentryBrowser: 2,
  sentryNode: 3,
};

const clickTest = (index: number) =>
  fireEvent.click(screen.getAllByRole("button", { name: "Test" })[index]);

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.clearAllMocks();
});

describe("TestZone", () => {
  it("renders all configured test actions", () => {
    render(<TestZone project={project} />);

    expect(screen.getByText("Airbrake: JavaScript")).toBeDefined();
    expect(screen.getByText("Airbrake: Node.js")).toBeDefined();
    expect(screen.getByText("Sentry: Browser")).toBeDefined();
    expect(screen.getByText("Sentry: Node.js")).toBeDefined();
    expect(screen.getAllByRole("button", { name: "Test" })).toHaveLength(4);
  });

  it("uses one pending action while running a test", async () => {
    let resolveAction: ((result: { ok: true }) => void) | undefined;
    sendAirbrakeNodeExceptionMock.mockReturnValue(
      new Promise<{ ok: true }>((resolve) => {
        resolveAction = resolve;
      }),
    );

    render(<TestZone project={project} />);
    clickTest(actions.airbrakeNode);

    expect(screen.getByRole("button", { name: /Sending/ })).toBeDefined();
    expect(
      screen
        .getAllByRole("button")
        .every((button) => button.hasAttribute("disabled")),
    ).toBe(true);

    expect(sendAirbrakeNodeExceptionMock).toHaveBeenCalledWith(project.id);

    resolveAction?.({ ok: true });

    await waitFor(() => {
      expect(refreshMock).toHaveBeenCalled();
    });
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it.each([
    [actions.airbrakeNode, sendAirbrakeNodeExceptionMock, "Airbrake Node.js"],
    [actions.sentryNode, sendSentryNodeExceptionMock, "Sentry Node.js"],
  ])(
    "shows the failure returned by server action %i",
    async (index, send, label) => {
      send.mockResolvedValue({ ok: false, error: "404 Not Found" });
      render(<TestZone project={project} />);
      clickTest(index);
      expect((await screen.findByRole("alert")).textContent).toBe(
        `${label} test failed: 404 Not Found`,
      );
      expect(refreshMock).not.toHaveBeenCalled();
    },
  );

  describe.each([
    ["Airbrake", actions.airbrakeBrowser, "/api/v3/projects/1/notices?key="],
    ["Sentry", actions.sentryBrowser, "/api/sentry/project-123/envelope?"],
  ])("%s browser SDK", (_name, index, path) => {
    it("shows an error when intake rejects the event", async () => {
      const server = await startCaptureServer({ responseStatus: 404 });
      try {
        jsdom.reconfigure({ url: `${server.baseUrl}/projects/p1` });
        render(<TestZone project={project} />);
        clickTest(index);
        expect((await screen.findByRole("alert")).textContent).toContain("404");
        expect(server.requests).toHaveLength(1);
        expect(refreshMock).not.toHaveBeenCalled();
      } finally {
        await server.close();
      }
    });

    it("sends one event per click and leaves the page unhooked", async () => {
      const server = await startCaptureServer();
      try {
        jsdom.reconfigure({ url: `${server.baseUrl}/projects/p1` });
        render(<TestZone project={project} />);
        const hooks = () => [
          window.onerror,
          window.onunhandledrejection,
          window.fetch,
          console.log,
          history.pushState,
          XMLHttpRequest.prototype.open,
        ];
        const before = hooks();
        const added = [
          vi.spyOn(window, "addEventListener"),
          vi.spyOn(document, "addEventListener"),
        ];
        const removed = [
          vi.spyOn(window, "removeEventListener"),
          vi.spyOn(document, "removeEventListener"),
        ];

        for (const clicks of [1, 2]) {
          clickTest(index);
          await waitFor(() =>
            expect(refreshMock).toHaveBeenCalledTimes(clicks),
          );
          await waitFor(() =>
            expect(
              screen.getAllByRole("button", { name: "Test" }),
            ).toHaveLength(4),
          );
        }

        expect(hooks()).toEqual(before);
        const calls = (spies: typeof added | typeof removed) =>
          spies.flatMap((spy) => spy.mock.calls.map(([name]) => name)).sort();
        expect(calls(removed)).toEqual(calls(added));
        expect(server.requests).toHaveLength(2);
        expect(server.requests[0].url).toContain(path);
        expect(screen.queryByRole("alert")).toBeNull();
      } finally {
        await server.close();
      }
    });
  });
});
