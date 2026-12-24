// @vitest-environment node

import { gzipSync } from "node:zlib";
import { createEnvelope, serializeEnvelope } from "@sentry/core";
import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const revalidateTagMock = vi.fn();

vi.mock("next/cache", () => ({
  revalidateTag: revalidateTagMock,
}));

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
const { OPTIONS, POST } = await import(
  "@/app/api/sentry/[project_id]/envelope/route"
);

const envelope = (() => {
  const event = {
    event_id: "abc123",
    environment: "test-env",
    release: "airbroke-test@1.0.0",
    platform: "node",
    exception: { values: [{ type: "Error", value: "boom" }] },
  };

  const serialized = serializeEnvelope(
    createEnvelope(
      {
        sdk: { name: "sentry.javascript.node", version: "10.30.0" },
        sent_at: "2025-01-01T00:00:00.000Z",
      },
      [[{ type: "event" }, event]],
    ),
  );

  return typeof serialized === "string"
    ? serialized
    : Buffer.from(serialized).toString("utf8");
})();
const compressedEnvelope = gzipSync(envelope);

describe("POST /api/sentry/[project_id]/envelope", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("accepts envelope and processes errors", async () => {
    vi.mocked(db.project.findFirst).mockResolvedValue({
      id: "p1",
      api_key: "k1",
      paused: false,
    } as unknown as Awaited<ReturnType<typeof db.project.findFirst>>);

    const req = new NextRequest(
      new URL("http://localhost/api/sentry/p1/envelope?sentry_key=k1"),
      {
        method: "POST",
        body: envelope,
        headers: {
          "content-type": "application/x-sentry-envelope",
        },
      },
    );

    const res = await POST(req, {
      params: Promise.resolve({ project_id: "p1" }),
    });
    const json = await res.json();

    expect(res.status).toBe(201);
    expect(json.id).toBe("abc123");
    expect(upsertNoticeOccurrence).toHaveBeenCalledTimes(1);
    expect(revalidateTagMock).toHaveBeenCalledExactlyOnceWith(
      "project-activity:p1",
      "max",
    );
    expect(vi.mocked(db.project.findFirst)).toHaveBeenCalledWith({
      where: { id: "p1", api_key: "k1", paused: false },
    });
  });

  it("returns 404 when project missing", async () => {
    vi.mocked(db.project.findFirst).mockResolvedValue(null);
    const req = new NextRequest(
      new URL("http://localhost/api/sentry/p1/envelope?sentry_key=k1"),
      { method: "POST", body: envelope },
    );
    const res = await POST(req, {
      params: Promise.resolve({ project_id: "p1" }),
    });
    expect(res.status).toBe(404);
    expect(revalidateTagMock).not.toHaveBeenCalled();
  });

  it.each([
    ["p1", "sentry_key=%00"],
    ["p\0", "sentry_key=k1"],
  ])(
    "returns 404 without a lookup for a NUL character in %j ?%s",
    async (project_id, query) => {
      const req = new NextRequest(
        new URL(`http://localhost/api/sentry/p1/envelope?${query}`),
        { method: "POST", body: envelope },
      );
      const res = await POST(req, { params: Promise.resolve({ project_id }) });

      expect(res.status).toBe(404);
      expect(db.project.findFirst).not.toHaveBeenCalled();
    },
  );

  it.each([
    ["an empty body", "", {}],
    ["plain text", "not json", {}],
    [
      "a corrupt gzip body",
      new Uint8Array([0x1f, 0x8b, 1, 2, 3]),
      { "content-encoding": "gzip" },
    ],
    ["a broken event", '{}\n{"type":"event"}\n{"message":', {}],
  ])("returns a shaped 400 response for %s", async (_name, body, headers) => {
    const warnSpy = vi
      .spyOn(console, "warn")
      .mockImplementation(() => undefined);
    vi.mocked(db.project.findFirst).mockResolvedValue({
      id: "p1",
    } as unknown as Awaited<ReturnType<typeof db.project.findFirst>>);

    const res = await POST(
      new NextRequest(
        new URL("http://localhost/api/sentry/p1/envelope?sentry_key=k1"),
        { method: "POST", body, headers },
      ),
      { params: Promise.resolve({ project_id: "p1" }) },
    );
    warnSpy.mockRestore();

    expect(res.status).toBe(400);
    await expect(res.json()).resolves.toEqual({ error: "invalid envelope" });
    expect(res.headers.get("Access-Control-Allow-Origin")).toBe("*");
    expect(upsertNoticeOccurrence).not.toHaveBeenCalled();
    expect(revalidateTagMock).not.toHaveBeenCalled();
  });

  it.each([
    ["session", '{}\n{"type":"session"}\n{"sid":"a"}'],
    ["client report", '{}\n{"type":"client_report"}\n{}'],
    ["header only", "{}"],
  ])(
    "accepts and ignores an envelope without events: %s",
    async (_name, body) => {
      vi.mocked(db.project.findFirst).mockResolvedValue({
        id: "p1",
      } as unknown as Awaited<ReturnType<typeof db.project.findFirst>>);

      const res = await POST(
        new NextRequest(
          new URL("http://localhost/api/sentry/p1/envelope?sentry_key=k1"),
          { method: "POST", body },
        ),
        { params: Promise.resolve({ project_id: "p1" }) },
      );

      expect(res.status).toBe(200);
      await expect(res.json()).resolves.toEqual({});
      expect(res.headers.get("Access-Control-Allow-Origin")).toBe("*");
      expect(upsertNoticeOccurrence).not.toHaveBeenCalled();
      expect(revalidateTagMock).not.toHaveBeenCalled();
    },
  );

  it("does not hide a database failure as an invalid envelope", async () => {
    vi.mocked(db.project.findFirst).mockResolvedValue({
      id: "p1",
    } as unknown as Awaited<ReturnType<typeof db.project.findFirst>>);
    vi.mocked(upsertNoticeOccurrence).mockRejectedValueOnce(
      new Error("database down"),
    );

    await expect(
      POST(
        new NextRequest(
          new URL("http://localhost/api/sentry/p1/envelope?sentry_key=k1"),
          { method: "POST", body: envelope },
        ),
        { params: Promise.resolve({ project_id: "p1" }) },
      ),
    ).rejects.toThrow("database down");
  });

  it("returns 413 for oversized compressed payload", async () => {
    vi.mocked(db.project.findFirst).mockResolvedValue({
      id: "p1",
      api_key: "k1",
      paused: false,
    } as unknown as Awaited<ReturnType<typeof db.project.findFirst>>);

    const req = new NextRequest(
      new URL("http://localhost/api/sentry/p1/envelope?sentry_key=k1"),
      {
        method: "POST",
        body: new Uint8Array(1024 * 1024 + 1),
        headers: {
          "content-type": "application/x-sentry-envelope",
        },
      },
    );

    const res = await POST(req, {
      params: Promise.resolve({ project_id: "p1" }),
    });

    expect(res.status).toBe(413);
  });

  it("returns 413 for oversized decompressed payload", async () => {
    vi.mocked(db.project.findFirst).mockResolvedValue({
      id: "p1",
      api_key: "k1",
      paused: false,
    } as unknown as Awaited<ReturnType<typeof db.project.findFirst>>);

    const oversized = gzipSync(Buffer.alloc(5 * 1024 * 1024 + 1, "a"));
    const req = new NextRequest(
      new URL("http://localhost/api/sentry/p1/envelope?sentry_key=k1"),
      {
        method: "POST",
        body: oversized,
        headers: {
          "content-encoding": "gzip",
          "content-type": "application/x-sentry-envelope",
        },
      },
    );

    const res = await POST(req, {
      params: Promise.resolve({ project_id: "p1" }),
    });

    expect(res.status).toBe(413);
  });

  it("accepts gzip encoded envelope", async () => {
    vi.mocked(db.project.findFirst).mockResolvedValue({
      id: "p1",
      api_key: "k1",
      paused: false,
    } as unknown as Awaited<ReturnType<typeof db.project.findFirst>>);

    const req = new NextRequest(
      new URL("http://localhost/api/sentry/p1/envelope?sentry_key=k1"),
      {
        method: "POST",
        body: compressedEnvelope,
        headers: {
          "content-encoding": "gzip",
          "content-type": "application/x-sentry-envelope",
        },
      },
    );

    const res = await POST(req, {
      params: Promise.resolve({ project_id: "p1" }),
    });

    expect(res.status).toBe(201);
    expect(upsertNoticeOccurrence).toHaveBeenCalledTimes(1);
  });
});

describe("OPTIONS /api/sentry/[project_id]/envelope", () => {
  const previousOrigins = process.env.AIRBROKE_CORS_ORIGINS;

  afterEach(() => {
    vi.clearAllMocks();
    if (previousOrigins === undefined) {
      delete process.env.AIRBROKE_CORS_ORIGINS;
    } else {
      process.env.AIRBROKE_CORS_ORIGINS = previousOrigins;
    }
  });

  it("handles OPTIONS preflight with CORS headers", async () => {
    process.env.AIRBROKE_CORS_ORIGINS = "http://localhost:3000";

    const req = new NextRequest(
      new URL("http://localhost/api/sentry/p1/envelope"),
      {
        method: "OPTIONS",
        headers: {
          origin: "http://localhost:3000",
          "access-control-request-headers": "x-sentry-auth, content-type",
        },
      },
    );

    const res = await OPTIONS(req);
    expect(res.status).toBe(200);
    expect(res.headers.get("Access-Control-Allow-Methods")).toBe(
      "POST, OPTIONS",
    );
    expect(res.headers.get("Access-Control-Allow-Origin")).toBe(
      "http://localhost:3000",
    );
    expect(res.headers.get("Access-Control-Allow-Headers")).toBe(
      "x-sentry-auth, content-type",
    );
  });
});
