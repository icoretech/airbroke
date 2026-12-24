// @vitest-environment node

import { randomUUID } from "node:crypto";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { poolOptionsFromUrl } from "@/lib/dbPoolOptions";

const base = "postgresql://user:password@db/airbroke";

describe("poolOptionsFromUrl", () => {
  it.each([
    [base, {}],
    [`${base}?application_name=airbroke`, {}],
    [
      `${base}?connection_limit=5&pool_timeout=10`,
      { max: 5, connectionTimeoutMillis: 10_000 },
    ],
    [`${base}?connect_timeout=5`, { connectionTimeoutMillis: 5_000 }],
    [
      `${base}?connect_timeout=5&pool_timeout=10`,
      { connectionTimeoutMillis: 10_000 },
    ],
    // Zero means no time limit, so it must not fall back to connect_timeout.
    [`${base}?connect_timeout=5&pool_timeout=0`, {}],
    [`${base}?connection_limit=0&pool_timeout=0`, {}],
    [`${base}?connection_limit=-3&pool_timeout=1.5`, {}],
    [`${base}?connection_limit=many&pool_timeout=`, {}],
    // new URL() rejects this socket form, node-postgres does not.
    [
      "postgresql://user:password@/airbroke?host=/run&connection_limit=4",
      { max: 4 },
    ],
  ])("reads %s", (url, expected) => {
    expect(poolOptionsFromUrl(url)).toEqual(expected);
  });
});

describe("database client", () => {
  beforeEach(() => {
    vi.resetModules();
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("applies connection_limit and pool_timeout from DATABASE_URL", async () => {
    const applicationName = `pool-${randomUUID()}`;
    const url = new URL(process.env.DATABASE_URL ?? "");
    url.searchParams.set("connection_limit", "2");
    url.searchParams.set("pool_timeout", "1");
    url.searchParams.set("application_name", applicationName);
    const { db: observer } = await import("@/lib/db");
    await observer.$queryRaw`select 1`;

    vi.resetModules();
    vi.stubEnv("DATABASE_URL", url.toString());
    const { db } = await import("@/lib/db");
    try {
      const queries = Promise.allSettled(
        Array.from({ length: 4 }, () => db.$queryRaw`select pg_sleep(2)::text`),
      );
      await new Promise((resolve) => setTimeout(resolve, 500));
      const [{ count }] = await observer.$queryRaw<[{ count: number }]>`
        select count(*)::int as count from pg_stat_activity
        where application_name = ${applicationName}`;
      const statuses = (await queries).map((result) => result.status).sort();

      expect(count).toBe(2);
      // The two queries left waiting for a slot give up after a second.
      expect(statuses).toEqual([
        "fulfilled",
        "fulfilled",
        "rejected",
        "rejected",
      ]);
    } finally {
      await db.$disconnect();
      await observer.$disconnect();
    }
  });

  it.each([
    "prisma://accelerate.example/?api_key=abc",
    "prisma+postgres://accelerate.example/?api_key=abc",
  ])("names DATABASE_URL when it is %s", async (url) => {
    vi.stubEnv("DATABASE_URL", url);
    const { db } = await import("@/lib/db");

    expect(() => db.project).toThrow(
      /DATABASE_URL must be a postgresql:\/\/ or postgres:\/\/ URL/,
    );
  });
});
