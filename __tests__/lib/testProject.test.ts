// @vitest-environment node

import { afterEach, describe, expect, it, vi } from "vitest";
import { createProject } from "@/__tests__/factories/prismaFactories";
import { startCaptureServer } from "@/__tests__/helpers/captureServer";
import { sendAirbrakeNodeException } from "@/lib/actions/airbrakeActions";
import { requireAuth } from "@/lib/actions/requireAuth";
import { revalidateProjectShellPaths } from "@/lib/actions/revalidateProjectShellPaths";
import { sendSentryNodeException } from "@/lib/actions/sentryActions";
import { db } from "@/lib/db";

vi.mock("@/lib/actions/requireAuth", () => ({ requireAuth: vi.fn() }));
vi.mock("@/lib/actions/revalidateProjectShellPaths", () => ({
  revalidateProjectShellPaths: vi.fn(),
}));

const processEvents = ["beforeExit", "uncaughtException", "unhandledRejection"];
const listenerCounts = () =>
  processEvents.map((event) => process.listenerCount(event));

const projectIds: string[] = [];

async function createTestProject() {
  const project = await createProject();
  projectIds.push(project.id);
  return project;
}

afterEach(async () => {
  vi.unstubAllEnvs();
  vi.clearAllMocks();
  await db.project.deleteMany({ where: { id: { in: projectIds.splice(0) } } });
});

describe.each([
  ["Airbrake", sendAirbrakeNodeException],
  ["Sentry", sendSentryNodeException],
])("%s Node SDK test event", (_name, send) => {
  it("requires authentication", async () => {
    vi.mocked(requireAuth).mockRejectedValueOnce(new Error("Unauthorized"));
    await expect(send("p1")).rejects.toThrow("Unauthorized");
  });

  it("returns an error when the configured origin is not an HTTP URL", async () => {
    for (const url of ["", "file:///sample", "http://user@example.com"]) {
      vi.stubEnv("BETTER_AUTH_URL", url);
      expect(await send("p1")).toEqual({
        ok: false,
        error: expect.stringContaining("BETTER_AUTH_URL"),
      });
    }
  });

  it("sends to the configured origin with the stored key and leaves no process listeners", async () => {
    const server = await startCaptureServer();
    try {
      vi.stubEnv("BETTER_AUTH_URL", `${server.baseUrl}/auth`);
      const project = await createTestProject();
      const before = listenerCounts();
      expect(await send(project.id)).toEqual({ ok: true });
      expect(await send(project.id)).toEqual({ ok: true });
      expect(listenerCounts()).toEqual(before);
      expect(server.requests).toHaveLength(2);
      expect(server.requests[0].url).toContain(project.api_key);
      expect(revalidateProjectShellPaths).toHaveBeenCalledWith(project.id);
    } finally {
      await server.close();
    }
  });

  it("returns an error when intake rejects the event", async () => {
    const server = await startCaptureServer({ responseStatus: 404 });
    try {
      vi.stubEnv("BETTER_AUTH_URL", server.baseUrl);
      const project = await createTestProject();
      expect(await send(project.id)).toEqual({
        ok: false,
        error: expect.stringContaining("404"),
      });
      expect(server.requests).toHaveLength(1);
      expect(revalidateProjectShellPaths).not.toHaveBeenCalled();
    } finally {
      await server.close();
    }
  });

  it("returns an error when the origin is unreachable", async () => {
    const server = await startCaptureServer();
    await server.close();
    vi.stubEnv("BETTER_AUTH_URL", server.baseUrl);
    const project = await createTestProject();
    expect(await send(project.id)).toEqual({
      ok: false,
      error: expect.stringMatching(/\S/),
    });
  });
});

it("keeps process listeners registered by the application itself", async () => {
  const server = await startCaptureServer();
  const listener = () => {};
  process.on("unhandledRejection", listener);
  try {
    vi.stubEnv("BETTER_AUTH_URL", server.baseUrl);
    const project = await createTestProject();
    await sendAirbrakeNodeException(project.id);
    expect(process.listeners("unhandledRejection")).toContain(listener);
  } finally {
    process.off("unhandledRejection", listener);
    await server.close();
  }
});
