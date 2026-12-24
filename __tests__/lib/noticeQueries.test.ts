// @vitest-environment node
import { afterEach, describe, expect, it } from "vitest";
import { db } from "@/lib/db";
import {
  getNoticeEnvs,
  getNotices,
  getNoticesCountByProjectId,
  getUnresolvedNoticeCounts,
} from "@/lib/queries/notices";
import { PAGE_SIZE } from "@/lib/queries/pagination";
import { createNotice, createProject } from "../factories/prismaFactories";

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

describe("notice queries", () => {
  it("filters notices by project, resolution, environment, and search", async () => {
    const project = await createTrackedProject();
    const otherProject = await createTrackedProject();

    const unresolvedProduction = await createNotice(project.id, {
      env: "production",
      kind: "AlphaCheckoutError",
      seen_count: BigInt(4),
    });
    const unresolvedStaging = await createNotice(project.id, {
      env: "staging",
      kind: "GammaWorkersError",
      seen_count: BigInt(2),
    });
    const resolvedProduction = await createNotice(project.id, {
      env: "production",
      kind: "BetaCheckoutError",
      seen_count: BigInt(10),
      resolved_at: new Date("2026-01-02T00:00:00.000Z"),
    });
    await createNotice(otherProject.id, {
      env: "production",
      kind: "AlphaCheckoutError",
      seen_count: BigInt(99),
    });

    const defaultUnresolved = await getNotices(project.id, {
      sortAttr: "kind",
      sortDir: "asc",
    });
    expect(defaultUnresolved.rows.map((notice) => notice.id)).toEqual([
      unresolvedProduction.id,
      unresolvedStaging.id,
    ]);

    const resolvedOnly = await getNotices(project.id, {
      resolvedFilter: "resolved",
      sortAttr: "seen_count",
      sortDir: "desc",
    });
    expect(resolvedOnly.rows.map((notice) => notice.id)).toEqual([
      resolvedProduction.id,
    ]);

    const matchingProduction = await getNotices(project.id, {
      resolvedFilter: "all",
      filterByEnv: "production",
      searchQuery: "checkout",
      sortAttr: "seen_count",
      sortDir: "desc",
    });
    expect(matchingProduction.rows.map((notice) => notice.id)).toEqual([
      resolvedProduction.id,
      unresolvedProduction.id,
    ]);
    expect(matchingProduction.total).toBe(2);
  });

  it("pages through notices that share the sort value without overlap", async () => {
    const project = await createTrackedProject();
    const updated_at = new Date("2026-01-02T00:00:00.000Z");
    await db.notice.createMany({
      data: Array.from({ length: PAGE_SIZE + 1 }, (_, index) => ({
        project_id: project.id,
        env: "production",
        kind: `Error${index}`,
        updated_at,
      })),
    });
    await createNotice(project.id, { env: "staging", updated_at });

    const readPage = (page: number) =>
      getNotices(project.id, { filterByEnv: "production", page });
    const [first, second, pastTheEnd] = await Promise.all(
      [1, 2, 99].map(readPage),
    );

    expect(first.rows).toHaveLength(PAGE_SIZE);
    expect(first.total).toBe(PAGE_SIZE + 1);
    expect(second.rows).toHaveLength(1);
    expect(
      new Set([...first.rows, ...second.rows].map((notice) => notice.id)).size,
    ).toBe(PAGE_SIZE + 1);
    expect(pastTheEnd).toEqual(second);
    await expect(readPage(1)).resolves.toEqual(first);
  });

  it("reads an empty list as its first page", async () => {
    const project = await createTrackedProject();

    await expect(getNotices(project.id, { page: 5 })).resolves.toEqual({
      rows: [],
      total: 0,
      page: 1,
    });
  });

  it("matches backslash, percent and underscore literally", async () => {
    const project = await createTrackedProject();
    const kinds = [
      "App\\Exceptions\\PaymentFailed",
      "user_id missing",
      "userXid missing",
      "100% full",
    ];
    for (const kind of kinds) await createNotice(project.id, { kind });

    const search = async (searchQuery: string) =>
      (await getNotices(project.id, { searchQuery })).rows.map((n) => n.kind);

    await expect(search("app\\exceptions\\pay")).resolves.toEqual([kinds[0]]);
    await expect(search("user_id")).resolves.toEqual([kinds[1]]);
    await expect(search("%")).resolves.toEqual([kinds[3]]);
  });

  it("counts only unresolved notices per project", async () => {
    const project = await createTrackedProject();
    const resolvedProject = await createTrackedProject();
    const resolved_at = new Date("2026-01-02T00:00:00.000Z");
    await createNotice(project.id);
    await createNotice(project.id);
    await createNotice(project.id, { resolved_at });
    await createNotice(resolvedProject.id, { resolved_at });

    const counts = await getUnresolvedNoticeCounts();

    expect(counts.get(project.id)).toBe(2);
    expect(counts.has(resolvedProject.id)).toBe(false);
  });

  it("counts notices and returns sorted distinct environments per project", async () => {
    const project = await createTrackedProject();
    const otherProject = await createTrackedProject();

    await createNotice(project.id, { env: "staging", kind: "WorkersError" });
    await createNotice(project.id, { env: "production", kind: "ApiError" });
    await createNotice(project.id, {
      env: "production",
      kind: "CheckoutError",
    });
    await createNotice(otherProject.id, {
      env: "qa",
      kind: "ApiError",
    });

    await expect(getNoticesCountByProjectId(project.id)).resolves.toBe(3);
    await expect(getNoticeEnvs(project.id)).resolves.toEqual([
      "production",
      "staging",
    ]);
  });
});
