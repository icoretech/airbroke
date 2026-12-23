// @vitest-environment node

import { afterEach, describe, expect, it, vi } from "vitest";
import { createProject } from "@/__tests__/factories/prismaFactories";
import { startCaptureServer } from "@/__tests__/helpers/captureServer";
import { sendAirbrakeNodeException } from "@/lib/actions/airbrakeActions";
import { requireAuth } from "@/lib/actions/requireAuth";
import { sendSentryNodeException } from "@/lib/actions/sentryActions";

vi.mock("@/lib/actions/requireAuth", () => ({ requireAuth: vi.fn() }));
vi.mock("@/lib/actions/revalidateProjectShellPaths", () => ({
  revalidateProjectShellPaths: vi.fn(),
}));

describe("Node SDK test destinations", () => {
  afterEach(() => vi.unstubAllEnvs());

  it.each([sendAirbrakeNodeException, sendSentryNodeException])(
    "requires authentication and a configured HTTP origin for %s",
    async (send) => {
      vi.mocked(requireAuth).mockRejectedValueOnce(new Error("Unauthorized"));
      await expect(send("p1")).rejects.toThrow("Unauthorized");
      for (const url of ["", "file:///sample", "http://user@example.com"]) {
        vi.stubEnv("BETTER_AUTH_URL", url);
        await expect(send("p1")).rejects.toThrow("BETTER_AUTH_URL");
      }
    },
  );

  it("sends Airbrake events to the configured origin using the stored project key", async () => {
    const server = await startCaptureServer();
    try {
      vi.stubEnv("BETTER_AUTH_URL", `${server.baseUrl}/auth`);
      const project = await createProject();
      await sendAirbrakeNodeException(project.id);
      expect(server.requests).toHaveLength(1);
      expect(server.requests[0].url).toContain(project.api_key);
    } finally {
      await server.close();
    }
  });
});
