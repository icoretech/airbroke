// @vitest-environment node

import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { startCaptureServer } from "@/__tests__/helpers/captureServer";
import { parseSentryEnvelope } from "@/lib/intake/parseSentryEnvelope";
import type { NodeOptions } from "@sentry/node";

vi.mock("next/cache", () => ({ revalidateTag: vi.fn() }));

vi.mock("@/lib/db", () => ({
  db: {
    project: {
      findFirst: vi.fn(),
    },
  },
}));

vi.mock("@/lib/intake/upsertNoticeOccurrence", () => ({
  upsertNoticeOccurrence: vi.fn(),
}));

const { db } = await import("@/lib/db");
const { upsertNoticeOccurrence } = await import(
  "@/lib/intake/upsertNoticeOccurrence"
);
const { POST } = await import("@/app/api/sentry/[project_id]/envelope/route");

describe("Sentry SDK → Airbroke intake contract", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("accepts envelope produced by @sentry/node (tunnel)", async () => {
    const projectId = "p1";
    const projectKey = "k1";

    const { baseUrl, requests, close } = await startCaptureServer({
      responseStatus: 200,
      responseHeaders: {},
      responseBody: "",
    });

    const SentryNode = await import("@sentry/node");

    SentryNode.init({
      dsn: `https://${projectKey}@example.ingest.sentry.io/1`,
      environment: "test-env",
      release: "airbroke-test@1.0.0",
      tunnel: `${baseUrl}/api/sentry/${projectId}/envelope?sentry_key=${projectKey}`,
      tracesSampleRate: 0,
      sampleRate: 1,
      sendClientReports: false,
      defaultIntegrations: false,
      integrations: [],
    });

    const eventId = SentryNode.captureException(new Error("boom"));
    await SentryNode.flush(2000);
    await SentryNode.close(0);

    await close();

    expect(eventId).toBeDefined();
    expect(requests.length).toBeGreaterThanOrEqual(1);

    const captured = requests.find(({ bodyText }) =>
      bodyText.includes('"type":"event"'),
    );
    if (!captured) {
      throw new Error("No Sentry event envelope captured from @sentry/node");
    }

    expect(captured.method).toBe("POST");
    expect(captured.url).toBe(
      `/api/sentry/${projectId}/envelope?sentry_key=${projectKey}`,
    );
    expect(captured.bodyText).toContain('"type":"event"');

    vi.mocked(db.project.findFirst).mockResolvedValue({
      id: projectId,
      api_key: projectKey,
      paused: false,
    } as unknown as Awaited<ReturnType<typeof db.project.findFirst>>);

    const sentryAuthHeader =
      headerValue(captured.headers["x-sentry-auth"]) ??
      `Sentry sentry_key=${projectKey}, sentry_version=7`;
    const contentEncoding = headerValue(captured.headers["content-encoding"]);
    const contentType =
      headerValue(captured.headers["content-type"]) ??
      "application/x-sentry-envelope";
    const headers: Record<string, string> = {
      "content-type": contentType,
      "x-sentry-auth": sentryAuthHeader,
    };
    if (contentEncoding) {
      headers["content-encoding"] = contentEncoding;
    }

    const req = new NextRequest(
      new URL(`http://localhost/api/sentry/${projectId}/envelope`),
      {
        method: "POST",
        body: bodyToArrayBuffer(captured.bodyRaw),
        headers,
      },
    );

    const res = await POST(req, {
      params: Promise.resolve({ project_id: projectId }),
    });
    const json = await res.json();

    expect(res.status).toBe(201);
    expect(json.id).toBe(eventId);
    expect(upsertNoticeOccurrence).toHaveBeenCalledTimes(1);
  });

  /** Sends one event with the real SDK and returns what the parser reads. */
  async function captureWithNodeSdk(
    options: NodeOptions,
    capture: (sentry: typeof import("@sentry/node")) => void,
  ) {
    const { baseUrl, requests, close } = await startCaptureServer({
      responseStatus: 200,
      responseBody: "",
    });
    const SentryNode = await import("@sentry/node");
    SentryNode.init({
      dsn: "https://k1@example.ingest.sentry.io/1",
      tunnel: `${baseUrl}/api/sentry/p1/envelope?sentry_key=k1`,
      sendClientReports: false,
      ...options,
    });
    capture(SentryNode);
    await SentryNode.flush(2000);
    await SentryNode.close(0);
    await close();

    const notices = requests.flatMap(
      ({ bodyRaw }) => parseSentryEnvelope(bodyRaw).notices,
    );
    expect(notices).toHaveLength(1);
    return notices[0].notice;
  }

  it("stores the captured error of a chain, starting at the frame that threw", async () => {
    function throwOuter() {
      throw new TypeError("outer", { cause: new Error("inner") });
    }

    const notice = await captureWithNodeSdk({}, (sentry) => {
      try {
        throwOuter();
      } catch (error) {
        sentry.captureException(error);
      }
    });

    expect(notice.errors[0]).toMatchObject({
      type: "TypeError",
      message: "outer",
    });
    expect(notice.errors[0].backtrace[0].function).toContain("throwOuter");
    expect(notice.context.causes).toEqual([{ type: "Error", value: "inner" }]);
  });

  it("stores a captured message without a stack trace", async () => {
    const notice = await captureWithNodeSdk(
      { defaultIntegrations: false, attachStacktrace: false },
      (sentry) => {
        sentry.captureMessage("hello");
      },
    );

    expect(notice.errors).toEqual([
      { type: "Message", message: "hello", backtrace: [] },
    ]);
  });

  it("reads the event when an empty file is attached", async () => {
    const notice = await captureWithNodeSdk(
      { defaultIntegrations: false },
      (sentry) => {
        sentry.withScope((scope) => {
          scope.addAttachment({ filename: "a.log", data: "" });
          sentry.captureException(new Error("boom"));
        });
      },
    );

    expect(notice.errors[0].message).toBe("boom");
  });

  it("accepts envelope produced by @sentry/browser (tunnel)", async () => {
    const projectId = "p1";
    const projectKey = "k1";

    const { baseUrl, requests, close } = await startCaptureServer({
      responseStatus: 200,
      responseHeaders: {},
      responseBody: "",
    });

    const tunnel = `${baseUrl}/api/sentry/${projectId}/envelope?sentry_key=${projectKey}`;

    const SentryBrowser = await import("@sentry/browser");
    SentryBrowser.init({
      dsn: "https://public@example.ingest.sentry.io/1",
      tunnel,
      environment: "test-env",
      release: "airbroke-test@1.0.0",
      tracesSampleRate: 0,
      sampleRate: 1,
      sendClientReports: false,
      defaultIntegrations: false,
      integrations: [],
    });

    SentryBrowser.captureException(new Error("boom"));
    await SentryBrowser.flush(5000);
    await SentryBrowser.close(0);

    await close();

    expect(requests.length).toBeGreaterThanOrEqual(1);
    const [captured] = requests;
    expect(captured?.method).toBe("POST");
    expect(captured?.url).toBe(
      `/api/sentry/${projectId}/envelope?sentry_key=${projectKey}`,
    );
    expect(captured?.bodyText).toContain('"type":"event"');

    vi.mocked(db.project.findFirst).mockResolvedValue({
      id: projectId,
      api_key: projectKey,
      paused: false,
    } as unknown as Awaited<ReturnType<typeof db.project.findFirst>>);

    const sentryAuthHeader =
      headerValue(captured.headers["x-sentry-auth"]) ??
      `Sentry sentry_key=${projectKey}, sentry_version=7`;
    const contentEncoding = headerValue(captured.headers["content-encoding"]);
    const contentType =
      headerValue(captured.headers["content-type"]) ??
      "application/x-sentry-envelope";
    const headers: Record<string, string> = {
      "content-type": contentType,
      "x-sentry-auth": sentryAuthHeader,
    };
    if (contentEncoding) {
      headers["content-encoding"] = contentEncoding;
    }

    const req = new NextRequest(
      new URL(`http://localhost/api/sentry/${projectId}/envelope`),
      {
        method: "POST",
        body: bodyToArrayBuffer(captured.bodyRaw),
        headers,
      },
    );

    const res = await POST(req, {
      params: Promise.resolve({ project_id: projectId }),
    });
    const json = await res.json();

    expect(res.status).toBe(201);
    expect(typeof json.id).toBe("string");
    expect(upsertNoticeOccurrence).toHaveBeenCalledTimes(1);
  });
});

function headerValue(value: string | string[] | undefined): string | undefined {
  if (!value) return undefined;
  if (Array.isArray(value)) return value.join(", ");
  return value;
}

function bodyToArrayBuffer(body: Uint8Array): ArrayBuffer {
  const copy = new Uint8Array(body.byteLength);
  copy.set(body);
  return copy.buffer;
}
