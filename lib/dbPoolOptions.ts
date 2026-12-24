import type { PoolConfig } from "pg";

type PoolOptions = Pick<PoolConfig, "max" | "connectionTimeoutMillis">;

function parseWholeNumber(value: string | null): number | undefined {
  return value && /^\d+$/.test(value) ? Number(value) : undefined;
}

/**
 * Reads the pool parameters of a Prisma-style DATABASE_URL. node-postgres takes
 * them only as constructor options and ignores them in the connection string.
 */
export function poolOptionsFromUrl(databaseUrl: string): PoolOptions {
  // The query string is cut out by hand because URL rejects the socket forms
  // node-postgres accepts, such as postgresql://user:password@/db?host=/run.
  const queryStart = databaseUrl.indexOf("?");
  if (queryStart === -1) return {};
  const params = new URLSearchParams(databaseUrl.slice(queryStart));

  const max = parseWholeNumber(params.get("connection_limit"));
  // node-postgres has one timeout for both waiting for a slot and connecting.
  // pool_timeout wins, and 0 keeps its meaning of waiting without a limit.
  const timeoutSeconds =
    parseWholeNumber(params.get("pool_timeout")) ??
    parseWholeNumber(params.get("connect_timeout"));

  return {
    ...(max ? { max } : {}),
    ...(timeoutSeconds
      ? { connectionTimeoutMillis: timeoutSeconds * 1000 }
      : {}),
  };
}
