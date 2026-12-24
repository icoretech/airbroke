// @vitest-environment node

import crypto, { randomUUID } from "node:crypto";
import { PrismaPg } from "@prisma/adapter-pg";
import { afterAll, describe, expect, test, vi } from "vitest";
import { db } from "@/lib/db";
import { upsertNoticeOccurrence } from "@/lib/intake/upsertNoticeOccurrence";
import { Prisma, PrismaClient } from "@/prisma/generated/client";
import { createProject as createProjectRow } from "../factories/prismaFactories";
import type { NoticeError } from "@/lib/intake/normalizeNoticeData";
import type { UpsertNoticeOccurrenceInput } from "@/lib/intake/upsertNoticeOccurrence";

const projectIds: string[] = [];

async function createProject() {
  const project = await createProjectRow();
  projectIds.push(project.id);
  return project;
}

async function buildInput(
  overrides?: Partial<UpsertNoticeOccurrenceInput>,
): Promise<UpsertNoticeOccurrenceInput> {
  return {
    project: await createProject(),
    error: { type: "Error", message: "boom", backtrace: [] },
    context: { environment: "test" },
    environment: {},
    session: {},
    requestParams: {},
    ...overrides,
  };
}

afterAll(async () => {
  await db.project.deleteMany({ where: { id: { in: projectIds } } });
});

describe("upsertNoticeOccurrence", () => {
  test("updates", async () => {
    const project = await createProject();
    const errorData: NoticeError = {
      type: "Error",
      message: "Error: deadlock detected",
      backtrace: [],
    };

    const contextData = { environment: "test" };
    const environmentData = {};
    const sessionData = {};
    const requestParamsData = {};

    const sequentialRequests = 2;

    for (let i = 0; i < sequentialRequests; i++) {
      await expect(
        upsertNoticeOccurrence({
          project,
          error: errorData,
          context: contextData,
          environment: environmentData,
          session: sessionData,
          requestParams: requestParamsData,
        }),
      ).resolves.not.toThrow();
    }
  });

  test("stores a sha256 message hash for occurrence dedupe", async () => {
    const project = await createProject();
    const errorData: NoticeError = {
      type: "Error",
      message: "Error: message hash regression",
      backtrace: [],
    };

    await upsertNoticeOccurrence({
      project,
      error: errorData,
      context: { environment: "test" },
      environment: {},
      session: {},
      requestParams: {},
    });

    const occurrence = await db.occurrence.findFirst({
      where: {
        notice: {
          project_id: project.id,
          env: "test",
          kind: "Error",
        },
      },
      select: {
        message_hash: true,
      },
    });

    expect(occurrence?.message_hash).toBe(
      crypto
        .createHash("sha256")
        .update(errorData.message, "utf8")
        .digest("hex"),
    );
  });

  test("stores only JSON-compatible payload values", async () => {
    const project = await createProject();
    const capturedAt = new Date("2026-01-02T03:04:05.000Z");
    const errorData: NoticeError = {
      type: "Error",
      message: "Error: JSON payload normalization",
      backtrace: [],
    };

    await upsertNoticeOccurrence({
      project,
      error: errorData,
      context: {
        environment: "test",
        capturedAt,
        missing: undefined,
        unsupported: () => "ignored",
        values: [1, undefined, Number.NaN],
      },
      environment: {},
      session: {},
      requestParams: {},
    });

    const occurrence = await db.occurrence.findFirstOrThrow({
      where: {
        notice: {
          project_id: project.id,
          env: "test",
          kind: "Error",
        },
      },
      select: { context: true },
    });

    expect(occurrence.context).toEqual({
      environment: "test",
      capturedAt: capturedAt.toISOString(),
      values: [1, null, null],
    });
  });

  test("handles deadlocks", async () => {
    const project = await createProject();

    const errorData: NoticeError = {
      type: "Error",
      message: "Error: deadlock detected",
      backtrace: [],
    };

    const contextData = { environment: "test" };
    const environmentData = {};
    const sessionData = {};
    const requestParamsData = {};

    const parallelRequests = 5;
    const promises = [];

    for (let i = 0; i < parallelRequests; i++) {
      promises.push(
        upsertNoticeOccurrence({
          project,
          error: errorData,
          context: contextData,
          environment: environmentData,
          session: sessionData,
          requestParams: requestParamsData,
        }),
      );
    }

    await expect(Promise.all(promises)).resolves.not.toThrow();
  });

  test.each(["P2002", "P2034"])(
    "throws after %s retries are exhausted",
    async (code) => {
      const conflict = new Prisma.PrismaClientKnownRequestError("Conflict", {
        code,
        clientVersion: "test",
      });
      const debugSpy = vi
        .spyOn(console, "debug")
        .mockImplementation(() => undefined);
      const transactionSpy = vi
        .spyOn(db(), "$transaction")
        .mockRejectedValue(conflict);

      try {
        await expect(
          upsertNoticeOccurrence(await buildInput()),
        ).rejects.toMatchObject({ code });
        expect(transactionSpy).toHaveBeenCalledTimes(3);
      } finally {
        transactionSpy.mockRestore();
        debugSpy.mockRestore();
      }
    },
  );

  test("stores text that PostgreSQL rejects with replacement characters", async () => {
    const input = await buildInput({
      error: { type: "Nul\0Error", message: "bad\0 \ud800", backtrace: [] },
      context: { environment: "te\0st", nested: { "k\ud800": ["a\0"] } },
      requestParams: { value: "\udc00", "nul\0key": 1 },
    });

    await upsertNoticeOccurrence(input);
    await upsertNoticeOccurrence(input);

    const notices = await db.notice.findMany({
      where: { project_id: input.project.id },
      include: { occurrences: true },
    });
    expect(notices).toHaveLength(1);
    expect(notices[0]).toMatchObject({
      kind: "Nul\uFFFDError",
      env: "te\uFFFDst",
      seen_count: BigInt(2),
    });
    expect(notices[0].occurrences).toHaveLength(1);
    expect(notices[0].occurrences[0]).toMatchObject({
      message: "bad\uFFFD \uFFFD",
      seen_count: BigInt(2),
      context: {
        environment: "te\uFFFDst",
        nested: { "k\uFFFD": ["a\uFFFD"] },
      },
      params: { value: "\uFFFD", "nul\uFFFDkey": 1 },
    });
  });

  test("bounds the error type and environment to the unique index limit", async () => {
    // Random three-byte characters, so that index compression cannot help.
    const longText = () =>
      Array.from({ length: 9000 }, () =>
        String.fromCharCode(0x4e00 + Math.floor(Math.random() * 20000)),
      ).join("");
    const type = longText();
    const environment = longText();
    const input = await buildInput({
      error: { type, message: "long", backtrace: [] },
      context: { environment },
    });

    await upsertNoticeOccurrence(input);
    await upsertNoticeOccurrence(input);

    const notices = await db.notice.findMany({
      where: { project_id: input.project.id },
      include: { occurrences: { select: { context: true } } },
    });
    expect(notices).toHaveLength(1);
    expect(notices[0]).toMatchObject({
      kind: type.slice(0, 500),
      env: environment.slice(0, 128),
      seen_count: BigInt(2),
      occurrences: [{ context: { environment, original_type: type } }],
    });
  });

  test("does not split a surrogate pair when it shortens the error type", async () => {
    const input = await buildInput({
      error: {
        type: `${"a".repeat(499)}\u{1f600}`,
        message: "m",
        backtrace: [],
      },
    });

    await upsertNoticeOccurrence(input);

    await expect(
      db.notice.findFirstOrThrow({ where: { project_id: input.project.id } }),
    ).resolves.toMatchObject({ kind: `${"a".repeat(499)}\uFFFD` });
  });

  test("writes the notice and the occurrence together or not at all", async () => {
    const input = await buildInput();
    await upsertNoticeOccurrence(input);
    const rejected = `rejected ${randomUUID()}`;
    const constraint = `test_reject_${randomUUID().replaceAll("-", "")}`;
    await db.$executeRawUnsafe(
      `ALTER TABLE occurrences ADD CONSTRAINT ${constraint} CHECK (message <> '${rejected}')`,
    );

    try {
      await expect(
        upsertNoticeOccurrence({
          ...input,
          error: { ...input.error, message: rejected },
        }),
      ).rejects.toThrow(constraint);
      await expect(
        upsertNoticeOccurrence({
          ...input,
          error: { type: "NewKind", message: rejected, backtrace: [] },
        }),
      ).rejects.toThrow(constraint);
    } finally {
      await db.$executeRawUnsafe(
        `ALTER TABLE occurrences DROP CONSTRAINT ${constraint}`,
      );
    }

    await expect(
      db.notice.findMany({ where: { project_id: input.project.id } }),
    ).resolves.toMatchObject([{ kind: "Error", seen_count: BigInt(1) }]);
  });

  test("handles a repeated event with two ON CONFLICT statements", async () => {
    const input = await buildInput();
    await upsertNoticeOccurrence(input);

    const client = new PrismaClient({
      adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
      log: [{ level: "query", emit: "event" }],
    });
    const queries: string[] = [];
    client.$on("query", ({ query }) => queries.push(query));
    const transactionSpy = vi
      .spyOn(db(), "$transaction")
      .mockImplementation(client.$transaction.bind(client));

    try {
      await upsertNoticeOccurrence(input);
    } finally {
      transactionSpy.mockRestore();
      await client.$disconnect();
    }

    const statements = queries.filter(
      (query) => !/^(BEGIN|COMMIT)/.test(query),
    );
    expect(statements).toHaveLength(2);
    for (const statement of statements) {
      expect(statement).toMatch(
        /^INSERT [\s\S]* ON CONFLICT [\s\S]* RETURNING/,
      );
    }
    expect(statements[1]?.split("RETURNING")[1]).not.toContain("backtrace");
  });
});
