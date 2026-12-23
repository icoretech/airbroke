// @vitest-environment node

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  createNotice,
  createOccurrence,
  createProject,
} from "@/__tests__/factories/prismaFactories";
import { startCaptureServer } from "@/__tests__/helpers/captureServer";
import { performReplay } from "@/lib/actions/occurrenceActions";
import * as policy from "@/lib/replay/publicAddress";
import { recordedRequest } from "@/lib/replay/recordedRequest";
import type { LookupAddress } from "node:dns";
import type { Context } from "@/types/airbroke";

const { getSession, lookup } = vi.hoisted(() => ({
  getSession: vi.fn(),
  lookup: vi.fn(),
}));
vi.mock("node:dns", () => ({ lookup }));
vi.mock("@/lib/auth", () => ({
  getAuth: () => ({ api: { getSession } }),
}));
vi.mock("next/headers", () => ({
  headers: vi.fn().mockResolvedValue(new Headers()),
}));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));

async function record(context: Context) {
  const project = await createProject();
  const notice = await createNotice(project.id);
  return (await createOccurrence(notice.id, { context: { ...context } })).id;
}

function resolveWith(records: LookupAddress[], error: Error | null = null) {
  lookup.mockImplementation((_host, _options, callback) => {
    queueMicrotask(() => callback(error, records));
  });
}

describe("performReplay", () => {
  beforeEach(() => {
    getSession.mockResolvedValue({ user: { id: "user1" } });
    lookup.mockReset();
    resolveWith([{ address: "127.0.0.1", family: 4 }]);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("authenticates before accepting an occurrence", async () => {
    getSession.mockResolvedValueOnce(null);
    await expect(performReplay("missing")).rejects.toThrow("Unauthorized");
    expect(lookup).not.toHaveBeenCalled();
  });

  it("only accepts an existing occurrence ID with a recorded request", async () => {
    // @ts-expect-error Old clients cannot submit arbitrary request contexts.
    expect((await performReplay({ url: "https://example.com" })).ok).toBe(
      false,
    );
    expect((await performReplay("missing")).ok).toBe(false);
    expect((await performReplay(await record({}))).ok).toBe(false);
    expect(lookup).not.toHaveBeenCalled();
  });

  it.each([
    null,
    { url: 42 },
    { url: "not a URL" },
    { url: "file:///sample" },
    { url: "https://example.com:25/" },
    { url: "https://user@example.com" },
    { url: "https://example.com", httpMethod: "CONNECT" },
    { url: "https://example.com", httpMethod: [] },
  ])("rejects malformed or unsupported context %j", (context) => {
    expect(recordedRequest(context)).toBeNull();
  });

  it("defaults to GET and accepts HTTPS without embedded credentials", () => {
    expect(recordedRequest({ url: "https://example.com/path" })).toEqual({
      url: new URL("https://example.com/path"),
      method: "GET",
      headers: {},
    });
  });

  it.each([
    "localhost.",
    "sub.localhost",
    "metadata.google.internal",
    "metadata.goog.",
    "service.cluster.local",
    "db",
    "127.1",
    "0x7f000001",
    "169.254.169.254",
    "[::1]",
    "[::ffff:127.0.0.1]",
    "[fd00::1]",
  ])("blocks %s before DNS or a connection", async (host) => {
    const id = await record({ url: `http://${host}/` });
    expect(await performReplay(id)).toEqual({
      ok: false,
      error: "Replay destination blocked or unavailable.",
    });
    expect(lookup).not.toHaveBeenCalled();
  });

  it("applies the same address checks before opening a TLS connection", async () => {
    resolveWith([{ address: "::ffff:7f00:1", family: 6 }]);
    const id = await record({ url: "https://example.com/" });
    expect(await performReplay(id)).toEqual({
      ok: false,
      error: "Replay destination blocked or unavailable.",
    });
    expect(lookup).toHaveBeenCalledExactlyOnceWith(
      "example.com",
      { all: true },
      expect.any(Function),
    );
  });

  it("blocks literal, private, mixed, empty and failed lookups without contacting a listener", async () => {
    const server = await startCaptureServer({ responseStatus: 403 });
    try {
      expect(
        (await performReplay(await record({ url: server.baseUrl }))).ok,
      ).toBe(false);
      const id = await record({
        url: server.baseUrl.replace("127.0.0.1", "example.com"),
      });
      const local = { address: "127.0.0.1", family: 4 };
      for (const answers of [
        [local],
        [local, { address: "2606:4700:4700::1111", family: 6 }],
        [],
      ]) {
        resolveWith(answers);
        expect(await performReplay(id)).toEqual({
          ok: false,
          error: "Replay destination blocked or unavailable.",
        });
      }
      resolveWith([], new Error("resolver details"));
      expect(await performReplay(id)).toEqual({
        ok: false,
        error: "Replay destination blocked or unavailable.",
      });
      expect(lookup).toHaveBeenCalledTimes(4);
      expect(server.requests).toHaveLength(0);
    } finally {
      await server.close();
    }
  });

  it.each([204, 302, 422])(
    "uses a single checked lookup and returns only HTTP %i",
    async (responseStatus) => {
      const server = await startCaptureServer({
        responseStatus,
        responseHeaders: { location: "/next" },
        responseBody: "hidden",
      });
      try {
        // Permit only the capture listener in this transport test.
        vi.spyOn(policy, "isPublicAddress").mockImplementation(
          (ip) => ip === "127.0.0.1",
        );
        const url = `${server.baseUrl.replace("127.0.0.1", "example.com")}/sample?q=1`;
        const id = await record({
          url,
          httpMethod: "post",
          headers: {
            Host: "other.example",
            Authorization: "hidden",
            Cookie: "hidden",
            "X-Forwarded-Host": "other.example",
            "Content-Length": "123",
            Accept: "application/json",
            "Content-Type": "invalid\r\nvalue",
          },
        });
        expect(await performReplay(id)).toEqual(
          responseStatus === 204
            ? { ok: true, status: 204 }
            : {
                ok: false,
                status: responseStatus,
                error: `HTTP request failed with status ${responseStatus}.`,
              },
        );
        expect(lookup).toHaveBeenCalledExactlyOnceWith(
          "example.com",
          { all: true },
          expect.any(Function),
        );
        expect(server.requests).toHaveLength(1);
        expect(server.requests[0]).toMatchObject({
          method: "POST",
          url: "/sample?q=1",
          headers: {
            host: new URL(url).host,
            accept: "application/json",
            "content-length": "0",
          },
        });
        for (const name of [
          "authorization",
          "cookie",
          "x-forwarded-host",
          "content-type",
        ]) {
          expect(server.requests[0].headers).not.toHaveProperty(name);
        }
      } finally {
        await server.close();
      }
    },
  );
});

describe("replay address policy", () => {
  it.each([
    "invalid",
    "0.0.0.0",
    "10.0.0.1",
    "100.64.0.1",
    "168.63.129.16",
    "172.31.0.1",
    "192.168.1.1",
    "198.18.0.1",
    "203.0.113.1",
    "224.1.2.3",
    "255.255.255.255",
    "::",
    "::ffff:7f00:1",
    "64:ff9b::1",
    "fe80::1",
    "2001:db8::1",
    "2002::1",
    "3fff::1",
    "ff02::1",
  ])("rejects %s", (ip) => {
    expect(policy.isPublicAddress(ip)).toBe(false);
  });
  it.each(["93.184.216.34", "2606:4700:4700::1111"])("accepts %s", (ip) => {
    expect(policy.isPublicAddress(ip)).toBe(true);
  });
});
