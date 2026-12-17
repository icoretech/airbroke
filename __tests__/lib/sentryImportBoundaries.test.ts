// @vitest-environment node

import { afterEach, describe, expect, it, vi } from "vitest";
import { startCaptureServer } from "@/__tests__/helpers/captureServer";

vi.mock("@/lib/actions/requireAuth", () => ({ requireAuth: vi.fn() }));
vi.mock("@/lib/actions/revalidateProjectShellPaths", () => ({
  revalidateProjectShellPaths: vi.fn(),
}));

describe("sentry import boundaries", () => {
  afterEach(() => {
    vi.resetModules();
    vi.doUnmock("@sentry/browser");
    vi.doUnmock("@sentry/node");
  });

  it("reads sentry config templates without importing sentry runtimes", async () => {
    vi.doMock("@sentry/browser", () => {
      throw new Error("@sentry/browser should not load for template strings");
    });
    vi.doMock("@sentry/node", () => {
      throw new Error("@sentry/node should not load for template strings");
    });

    const mod = await import("@/lib/integrations/sentryConfigTemplates");

    expect(mod.sentryBrowserTemplate).toContain('from "@sentry/browser"');
    expect(mod.sentryNodeTemplate).toContain('from "@sentry/node"');
  });

  it("loads the Node SDK only when the server action sends a test event", async () => {
    vi.doMock("@sentry/node", () => {
      throw new Error("@sentry/node should not load at module import time");
    });

    const { sendSentryNodeException } = await import(
      "@/lib/actions/sentryActions"
    );
    expect(require.cache[require.resolve("@sentry/node")]).toBeUndefined();

    const server = await startCaptureServer();
    try {
      const eventId = await sendSentryNodeException("p1", "k1", server.baseUrl);
      expect(server.requests).toContainEqual(
        expect.objectContaining({
          url: "/api/sentry/p1/envelope?sentry_key=k1",
          bodyText: expect.stringContaining(eventId),
        }),
      );
    } finally {
      await server.close();
      const sdk: typeof import("@sentry/node") = require("@sentry/node");
      await sdk.close();
    }
  });
});
