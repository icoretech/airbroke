// @vitest-environment node
import { afterEach, describe, expect, it } from "vitest";
import { db } from "@/lib/db";
import {
  getOccurrences,
  getOccurrencesCountByProjectId,
} from "@/lib/queries/occurrences";
import { PAGE_SIZE } from "@/lib/queries/pagination";
import {
  createNotice,
  createOccurrence,
  createProject,
} from "../factories/prismaFactories";

const projectIds: string[] = [];

async function createTrackedProject() {
  const project = await createProject();
  projectIds.push(project.id);
  return project;
}

afterEach(async () => {
  if (projectIds.length === 0) return;

  await db.project.deleteMany({
    where: { id: { in: projectIds.splice(0) } },
  });
});

describe("occurrence queries", () => {
  it("filters occurrences by notice, resolution, and search", async () => {
    const project = await createTrackedProject();
    const otherProject = await createTrackedProject();
    const notice = await createNotice(project.id, { kind: "CheckoutError" });
    const otherNotice = await createNotice(project.id, {
      kind: "WorkersError",
    });
    const externalNotice = await createNotice(otherProject.id, {
      kind: "CheckoutError",
    });

    const matchingUnresolved = await createOccurrence(notice.id, {
      message: "Needle failure",
      message_hash: "needle-unresolved",
      seen_count: BigInt(2),
    });
    const nonMatchingUnresolved = await createOccurrence(notice.id, {
      message: "Different failure",
      message_hash: "different-unresolved",
      seen_count: BigInt(4),
    });
    const matchingResolved = await createOccurrence(notice.id, {
      message: "Needle resolved",
      message_hash: "needle-resolved",
      seen_count: BigInt(8),
      resolved_at: new Date("2026-01-02T00:00:00.000Z"),
    });
    await createOccurrence(otherNotice.id, {
      message: "Needle from another notice",
      message_hash: "other-notice",
      seen_count: BigInt(16),
    });
    await createOccurrence(externalNotice.id, {
      message: "Needle from another project",
      message_hash: "external-notice",
      seen_count: BigInt(32),
    });

    const defaultUnresolved = await getOccurrences(notice.id, {
      sortAttr: "seen_count",
      sortDir: "asc",
    });
    expect(defaultUnresolved.rows.map((occurrence) => occurrence.id)).toEqual([
      matchingUnresolved.id,
      nonMatchingUnresolved.id,
    ]);

    const resolvedOnly = await getOccurrences(notice.id, {
      resolvedFilter: "resolved",
      sortAttr: "seen_count",
      sortDir: "desc",
    });
    expect(resolvedOnly.rows.map((occurrence) => occurrence.id)).toEqual([
      matchingResolved.id,
    ]);

    const needleMatches = await getOccurrences(notice.id, {
      resolvedFilter: "all",
      searchQuery: "needle",
      sortAttr: "seen_count",
      sortDir: "desc",
    });
    expect(needleMatches.rows.map((occurrence) => occurrence.id)).toEqual([
      matchingResolved.id,
      matchingUnresolved.id,
    ]);
    expect(needleMatches.total).toBe(2);
  });

  it("pages through occurrences that share the sort value without overlap", async () => {
    const project = await createTrackedProject();
    const notice = await createNotice(project.id);
    const updated_at = new Date("2026-01-02T00:00:00.000Z");
    await db.occurrence.createMany({
      data: Array.from({ length: PAGE_SIZE + 1 }, (_, index) => ({
        notice_id: notice.id,
        message: `Failure ${index}`,
        message_hash: `failure-${index}`,
        updated_at,
      })),
    });

    const [first, second, pastTheEnd] = await Promise.all(
      [1, 2, 99].map((page) => getOccurrences(notice.id, { page })),
    );

    expect(first.rows).toHaveLength(PAGE_SIZE);
    expect(first.total).toBe(PAGE_SIZE + 1);
    expect(second.rows).toHaveLength(1);
    expect(
      new Set([...first.rows, ...second.rows].map((row) => row.id)).size,
    ).toBe(PAGE_SIZE + 1);
    expect(pastTheEnd).toEqual(second);
  });

  it("lists only the columns the table renders", async () => {
    const project = await createTrackedProject();
    const notice = await createNotice(project.id, { kind: "ApiError" });
    await createOccurrence(notice.id, { context: { large: "payload" } });

    const { rows } = await getOccurrences(notice.id, {});

    expect(Object.keys(rows[0]).sort()).toEqual([
      "created_at",
      "id",
      "message",
      "notice",
      "resolved_at",
      "seen_count",
      "updated_at",
    ]);
    expect(rows[0].notice).toEqual({ kind: "ApiError", env: "test" });
  });

  it("matches backslash, percent and underscore literally", async () => {
    const project = await createTrackedProject();
    const notice = await createNotice(project.id);
    const messages = [
      "open C:\\app\\log",
      "user_id missing",
      "userXid missing",
      "100% full",
    ];
    for (const message of messages) {
      await createOccurrence(notice.id, { message });
    }

    const search = async (searchQuery: string) =>
      (await getOccurrences(notice.id, { searchQuery })).rows.map(
        (row) => row.message,
      );

    await expect(search("c:\\app")).resolves.toEqual([messages[0]]);
    await expect(search("user_id")).resolves.toEqual([messages[1]]);
    await expect(search("%")).resolves.toEqual([messages[3]]);
  });

  it("counts occurrences through notices owned by the project", async () => {
    const project = await createTrackedProject();
    const otherProject = await createTrackedProject();
    const firstNotice = await createNotice(project.id, { kind: "ApiError" });
    const secondNotice = await createNotice(project.id, {
      kind: "WorkerError",
    });
    const otherProjectNotice = await createNotice(otherProject.id, {
      kind: "ApiError",
    });

    await createOccurrence(firstNotice.id);
    await createOccurrence(firstNotice.id, { message_hash: "second" });
    await createOccurrence(secondNotice.id);
    await createOccurrence(otherProjectNotice.id);

    await expect(getOccurrencesCountByProjectId(project.id)).resolves.toBe(3);
  });
});
