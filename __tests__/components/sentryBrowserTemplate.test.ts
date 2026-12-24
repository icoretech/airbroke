import * as SentryBrowser from "@sentry/browser";
import { afterEach, expect, it, vi } from "vitest";
import { sentryBrowserTemplate } from "@/lib/integrations/sentryConfigTemplates";

afterEach(async () => {
  await SentryBrowser.close(0);
  vi.unstubAllGlobals();
});

it("the generated browser snippet reports uncaught errors and unhandled rejections", async () => {
  const bodies: string[] = [];
  vi.stubGlobal(
    "fetch",
    vi.fn(async (_url: string, init: RequestInit) => {
      bodies.push(String(init.body));
      return new Response("", { status: 200 });
    }),
  );

  const setup = sentryBrowserTemplate
    .replaceAll("{REPLACE_AIRBROKE_URL}", "https://airbroke.example.com")
    .replaceAll("{REPLACE_AIRBROKE_HOST}", "airbroke.example.com")
    .replaceAll("{REPLACE_PROJECT_ID}", "p1")
    .replaceAll("{REPLACE_PROJECT_KEY}", "k1")
    .replace(
      /import (\{[^}]+\}) from "@sentry\/browser";/,
      "const $1 = SentryBrowser;",
    );
  new Function("SentryBrowser", setup)(SentryBrowser);

  window.dispatchEvent(
    new ErrorEvent("error", { error: new Error("uncaught") }),
  );
  window.dispatchEvent(
    Object.assign(new Event("unhandledrejection"), {
      reason: new Error("rejected"),
    }),
  );
  await SentryBrowser.flush(5000);

  expect(bodies).toHaveLength(3);
  expect(bodies.some((body) => body.includes('"value":"uncaught"'))).toBe(true);
  expect(bodies.some((body) => body.includes('"value":"rejected"'))).toBe(true);
  for (const body of bodies) {
    expect(body).toContain('"type":"event"');
    expect(body).not.toContain('"type":"session"');
  }
});
