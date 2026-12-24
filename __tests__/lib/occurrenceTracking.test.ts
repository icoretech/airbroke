// @vitest-environment node

import { randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  createNotice,
  createOccurrence,
  createProject,
  createUser,
} from "@/__tests__/factories/prismaFactories";
import {
  reinstateAllOccurrences,
  resolveAllByProjectEnv,
  resolveAllOccurrences,
  resolveSelectedNotices,
} from "@/lib/actions/noticeActions";
import {
  createOccurrenceBookmark,
  reinstateOccurrence,
  removeOccurrenceBookmark,
  resolveOccurrence,
} from "@/lib/actions/occurrenceActions";
import { db } from "@/lib/db";
import { upsertNoticeOccurrence } from "@/lib/intake/upsertNoticeOccurrence";
import type { Project } from "@/prisma/generated/client";

const { getSessionMock, revalidatePathMock } = vi.hoisted(() => ({
  getSessionMock: vi.fn(),
  revalidatePathMock: vi.fn(),
}));

vi.mock("@/lib/auth", () => ({
  getAuth: () => ({ api: { getSession: getSessionMock } }),
}));
vi.mock("next/headers", () => ({
  headers: vi.fn().mockResolvedValue(new Headers()),
}));
vi.mock("next/cache", () => ({ revalidatePath: revalidatePathMock }));

const LONG_AGO = new Date("2026-01-01T10:00:00.000Z");

let project: Project;

beforeEach(async () => {
  getSessionMock.mockResolvedValue({ user: { id: "user1" } });
  revalidatePathMock.mockReset();
  project = await createProject();
});

afterEach(async () => {
  await db.project.deleteMany({ where: { id: project.id } });
});

function sendEvent(type = "Error", message = "boom") {
  return upsertNoticeOccurrence({
    project,
    error: { type, message, backtrace: [] },
    context: { environment: "test" },
    environment: {},
    session: {},
    requestParams: {},
  });
}

async function hourlyCount(occurrenceId: string) {
  const { _sum } = await db.hourlyOccurrence.aggregate({
    where: { occurrence_id: occurrenceId },
    _sum: { count: true },
  });
  return Number(_sum.count);
}

async function isResolved(noticeId: string) {
  const notice = await db.notice.findUniqueOrThrow({ where: { id: noticeId } });
  return notice.resolved_at !== null;
}

/** Notices whose resolved_at disagrees with their occurrences. */
async function countOutOfSync() {
  const [row] = await db.$queryRaw<{ count: number }[]>`
    SELECT count(*)::int AS count FROM notices
    WHERE project_id = ${project.id}
      AND (resolved_at IS NULL) <> EXISTS (
        SELECT 1 FROM occurrences
        WHERE notice_id = notices.id AND occurrences.resolved_at IS NULL
      )`;
  return row?.count;
}

describe("last seen and hourly counts", () => {
  it("change with a new event but not when an occurrence is resolved or reinstated", async () => {
    await sendEvent();
    const occurrence = await db.occurrence.findFirstOrThrow({
      where: { notice: { project_id: project.id } },
    });
    await db.occurrence.update({
      where: { id: occurrence.id },
      data: { updated_at: LONG_AGO },
    });

    await resolveOccurrence(occurrence.id);
    await reinstateOccurrence(occurrence.id);
    await resolveAllOccurrences(occurrence.notice_id, project.id);
    await reinstateAllOccurrences(occurrence.notice_id, project.id);
    await resolveSelectedNotices([occurrence.notice_id], project.id);

    await expect(
      db.occurrence.findUniqueOrThrow({ where: { id: occurrence.id } }),
    ).resolves.toMatchObject({
      updated_at: LONG_AGO,
      resolved_at: expect.any(Date),
      seen_count: BigInt(1),
    });
    expect(await hourlyCount(occurrence.id)).toBe(1);

    const before = Date.now();
    await sendEvent();

    const seenAgain = await db.occurrence.findUniqueOrThrow({
      where: { id: occurrence.id },
    });
    expect(seenAgain).toMatchObject({
      resolved_at: null,
      seen_count: BigInt(2),
    });
    expect(seenAgain.updated_at.getTime()).toBeGreaterThanOrEqual(before);
    expect(await hourlyCount(occurrence.id)).toBe(2);
  });
});

describe("notices.resolved_at", () => {
  it("follows every change to the occurrences", async () => {
    const [first, second] = [
      await createNotice(project.id),
      await createNotice(project.id),
    ];
    const a = await createOccurrence(first.id);
    const b = await createOccurrence(first.id);
    await createOccurrence(second.id);

    await resolveOccurrence(a.id);
    expect(await isResolved(first.id)).toBe(false);
    await resolveOccurrence(b.id);
    expect(await isResolved(first.id)).toBe(true);
    await reinstateOccurrence(a.id);
    expect(await isResolved(first.id)).toBe(false);
    await db.occurrence.delete({ where: { id: a.id } });
    expect(await isResolved(first.id)).toBe(true);
    await createOccurrence(first.id);
    expect(await isResolved(first.id)).toBe(false);

    // One statement that spans two notices.
    await resolveSelectedNotices([first.id, second.id], project.id);
    expect(await isResolved(first.id)).toBe(true);
    expect(await isResolved(second.id)).toBe(true);
  });

  it("is synced once per statement", async () => {
    const triggers = await db.$queryRaw<{ tgname: string }[]>`
      SELECT tgname FROM pg_trigger
      JOIN pg_proc ON pg_proc.oid = tgfoid
      WHERE tgrelid = 'occurrences'::regclass
        AND proname LIKE 'sync_notice%'
        AND (tgtype & 1) = 0
      ORDER BY tgname`;
    const rowTriggers = await db.$queryRaw<{ tgname: string }[]>`
      SELECT tgname FROM pg_trigger
      JOIN pg_proc ON pg_proc.oid = tgfoid
      WHERE tgrelid = 'occurrences'::regclass
        AND proname LIKE 'sync_notice%'
        AND (tgtype & 1) = 1`;

    expect(triggers.map(({ tgname }) => tgname)).toEqual([
      "sync_notices_resolved_at_delete",
      "sync_notices_resolved_at_insert",
      "sync_notices_resolved_at_update",
    ]);
    expect(rowTriggers).toEqual([]);
  });

  it("is stored in UTC whatever the time zone of the session is", async () => {
    const notice = await createNotice(project.id);
    const occurrence = await createOccurrence(notice.id);

    await db.$transaction([
      db.$executeRaw`SET LOCAL timezone = 'America/New_York'`,
      db.$executeRaw`
        UPDATE occurrences SET resolved_at = NOW() AT TIME ZONE 'UTC'
        WHERE id = ${occurrence.id}`,
    ]);

    const { resolved_at } = await db.notice.findUniqueOrThrow({
      where: { id: notice.id },
    });
    expect(Math.abs((resolved_at?.getTime() ?? 0) - Date.now())).toBeLessThan(
      60_000,
    );
  });

  it("stays open when an occurrence arrives while the last one is being resolved", async () => {
    const notice = await createNotice(project.id);
    const occurrence = await createOccurrence(notice.id);
    let insert: Promise<unknown> | undefined;

    await db.$transaction(async (tx) => {
      await tx.occurrence.update({
        where: { id: occurrence.id },
        data: { resolved_at: new Date() },
      });
      insert = createOccurrence(notice.id);
      await new Promise((resolve) => setTimeout(resolve, 500));
    });
    await insert;

    expect(await isResolved(notice.id)).toBe(false);
  });

  it("is set when the last two occurrences are resolved at the same time", async () => {
    const notice = await createNotice(project.id);
    const a = await createOccurrence(notice.id);
    const b = await createOccurrence(notice.id);
    let other: Promise<unknown> | undefined;

    await db.$transaction(async (tx) => {
      await tx.occurrence.update({
        where: { id: a.id },
        data: { resolved_at: new Date() },
      });
      other = resolveOccurrence(b.id);
      await new Promise((resolve) => setTimeout(resolve, 500));
    });
    await other;

    expect(await isResolved(notice.id)).toBe(true);
  });
});

describe("resolveAllByProjectEnv", () => {
  it("resolves only the chosen project and environment", async () => {
    const other = await createProject();
    try {
      const production = await createNotice(project.id, { env: "production" });
      const staging = await createNotice(project.id, { env: "staging" });
      const foreign = await createNotice(other.id, { env: "production" });
      for (const { id } of [production, staging, foreign]) {
        await createOccurrence(id);
      }

      await resolveAllByProjectEnv(project.id, "production");
      expect(await isResolved(production.id)).toBe(true);
      expect(await isResolved(staging.id)).toBe(false);

      await resolveAllByProjectEnv(project.id);
      expect(await isResolved(staging.id)).toBe(true);
      expect(await isResolved(foreign.id)).toBe(false);
    } finally {
      await db.project.delete({ where: { id: other.id } });
    }
  });
});

describe("concurrent changes", () => {
  it("counts every parallel event of one error exactly once", async () => {
    await Promise.all(Array.from({ length: 60 }, () => sendEvent()));

    const notices = await db.notice.findMany({
      where: { project_id: project.id },
      include: { occurrences: true },
    });
    expect(notices).toMatchObject([
      { seen_count: BigInt(60), occurrences: [{ seen_count: BigInt(60) }] },
    ]);
    expect(await hourlyCount(notices[0].occurrences[0].id)).toBe(60);
  });

  it("stores parallel events of many new errors in one project", async () => {
    await Promise.all(
      Array.from({ length: 120 }, (_, i) => sendEvent(`Error${i % 40}`)),
    );

    const notices = await db.notice.findMany({
      where: { project_id: project.id },
      include: { occurrences: true },
    });
    expect(notices).toHaveLength(40);
    for (const notice of notices) {
      expect(notice).toMatchObject({
        seen_count: BigInt(3),
        occurrences: [{ seen_count: BigInt(3) }],
      });
    }
    await expect(
      db.project.findUniqueOrThrow({ where: { id: project.id } }),
    ).resolves.toMatchObject({ notices_count: BigInt(40) });
  });

  it("keeps every event while the notices are resolved and reinstated", async () => {
    const debugSpy = vi.spyOn(console, "debug");
    const kinds = ["A", "B", "C"];
    await Promise.all(kinds.map((kind) => sendEvent(kind)));
    const notices = await db.notice.findMany({
      where: { project_id: project.id },
      include: { occurrences: true },
    });

    let sending = true;
    const triage = async (step: () => Promise<unknown>) => {
      while (sending) await step();
    };
    const triagers = [
      triage(() => resolveAllByProjectEnv(project.id)),
      triage(() =>
        resolveSelectedNotices(
          notices.map(({ id }) => id),
          project.id,
        ),
      ),
      ...notices.flatMap(({ id, occurrences }) => [
        triage(() => reinstateAllOccurrences(id, project.id)),
        triage(() => resolveOccurrence(occurrences[0].id)),
      ]),
    ];
    try {
      await Promise.all(
        Array.from({ length: 300 }, (_, i) => sendEvent(kinds[i % 3])),
      );
    } finally {
      sending = false;
      await Promise.all(triagers);
    }

    const after = await db.notice.findMany({
      where: { project_id: project.id },
      include: { occurrences: true },
    });
    for (const notice of after) {
      expect(notice).toMatchObject({
        seen_count: BigInt(101),
        occurrences: [{ seen_count: BigInt(101) }],
      });
      expect(await hourlyCount(notice.occurrences[0].id)).toBe(101);
    }
    expect(await countOutOfSync()).toBe(0);
    // The lock order prevents deadlocks, so no event needed a retry.
    expect(debugSpy).not.toHaveBeenCalled();
    debugSpy.mockRestore();
  });

  it("sends an event again when PostgreSQL aborts it because of a deadlock", async () => {
    const debugSpy = vi
      .spyOn(console, "debug")
      .mockImplementation(() => undefined);
    await sendEvent();
    const notice = await db.notice.findFirstOrThrow({
      where: { project_id: project.id },
      include: { occurrences: true },
    });
    let event: Promise<void> | undefined;

    // Lock the occurrence before the notice, the reverse of what intake does.
    // Intake has the shorter deadlock_timeout, so it is the one aborted.
    await db.$transaction(
      async (tx) => {
        await tx.$executeRaw`SET LOCAL deadlock_timeout = '30s'`;
        await tx.$queryRaw`SELECT 1 FROM occurrences WHERE id = ${notice.occurrences[0].id} FOR UPDATE`;
        event = sendEvent();
        await new Promise((resolve) => setTimeout(resolve, 300));
        await tx.$queryRaw`SELECT 1 FROM notices WHERE id = ${notice.id} FOR UPDATE`;
      },
      { timeout: 20_000 },
    );
    await event;

    expect(debugSpy).toHaveBeenCalledExactlyOnceWith(
      expect.stringContaining("P2034"),
    );
    debugSpy.mockRestore();
    await expect(
      db.notice.findUniqueOrThrow({
        where: { id: notice.id },
        include: { occurrences: true },
      }),
    ).resolves.toMatchObject({
      seen_count: BigInt(2),
      occurrences: [{ seen_count: BigInt(2) }],
    });
  });

  it("accepts every event while its notice is being deleted", async () => {
    let sending = true;
    const deleter = (async () => {
      while (sending) {
        await db.notice.deleteMany({ where: { project_id: project.id } });
      }
    })();
    try {
      await Promise.all(
        Array.from({ length: 200 }, (_, i) => sendEvent(`Error${i % 5}`)),
      );
    } finally {
      sending = false;
      await deleter;
    }

    await db.notice.deleteMany({ where: { project_id: project.id } });
    await sendEvent();
    await expect(
      db.project.findUniqueOrThrow({ where: { id: project.id } }),
    ).resolves.toMatchObject({ notices_count: BigInt(1) });
  });
});

describe("occurrence bookmarks", () => {
  it("can be created and removed again in another tab", async () => {
    const user = await createUser();
    getSessionMock.mockResolvedValue({ user: { id: user.id } });
    const { id } = await createOccurrence((await createNotice(project.id)).id);
    const count = () =>
      db.occurrenceBookmark.count({ where: { user_id: user.id } });

    try {
      await createOccurrenceBookmark(id);
      revalidatePathMock.mockReset();
      await createOccurrenceBookmark(id);
      expect(await count()).toBe(1);
      expect(revalidatePathMock).toHaveBeenCalledWith(`/occurrences/${id}`);

      await removeOccurrenceBookmark(id);
      revalidatePathMock.mockReset();
      await removeOccurrenceBookmark(id);
      expect(await count()).toBe(0);
      expect(revalidatePathMock).toHaveBeenCalledWith(`/occurrences/${id}`);
    } finally {
      await db.user.delete({ where: { id: user.id } });
    }
  });
});

describe("migrations", () => {
  it("index the occurrences of a notice by last seen and by open state", async () => {
    const indexes = await db.$queryRaw<{ indexdef: string }[]>`
      SELECT indexdef FROM pg_indexes
      WHERE tablename IN ('occurrences', 'occurrence_bookmarks')`;
    const definitions = indexes.map(({ indexdef }) => indexdef).join("\n");

    expect(definitions).toContain(
      "occurrences USING btree (notice_id, updated_at)",
    );
    expect(definitions).toContain(
      "occurrences USING btree (notice_id) WHERE (resolved_at IS NULL)",
    );
    expect(definitions).toContain(
      "occurrence_bookmarks USING btree (occurrence_id)",
    );
  });

  it("rename NextAuth Entra ID accounts unless the new account exists", async () => {
    const user = await createUser();
    const [moved, linked] = [randomUUID(), randomUUID()];
    await db.account.createMany({
      data: [
        { providerId: "microsoft-entra-id", accountId: moved },
        { providerId: "microsoft-entra-id", accountId: linked },
        { providerId: "microsoft", accountId: linked },
        { providerId: "github", accountId: moved },
      ].map((account) => ({ ...account, userId: user.id })),
    });

    try {
      await db.$executeRawUnsafe(
        await readFile(
          "prisma/migrations/20261224050100_rename_entra_account_provider/migration.sql",
          "utf8",
        ),
      );

      const accounts = await db.account.findMany({
        where: { userId: user.id },
      });
      const providersOf = (accountId: string) =>
        accounts
          .filter((account) => account.accountId === accountId)
          .map(({ providerId }) => providerId)
          .sort();
      expect(providersOf(moved)).toEqual(["github", "microsoft"]);
      expect(providersOf(linked)).toEqual(["microsoft", "microsoft-entra-id"]);
    } finally {
      await db.user.delete({ where: { id: user.id } });
    }
  });
});
