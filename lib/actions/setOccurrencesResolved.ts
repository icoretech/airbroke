import { db } from "@/lib/db";
import { Prisma } from "@/prisma/generated/client";

/**
 * Resolves or reinstates the occurrences of the selected notices. PostgreSQL
 * triggers sync the resolved_at of the notices.
 *
 * Intake locks a notice before its occurrences. The CTE locks the notices first
 * and in ID order to follow the same order, so that they cannot deadlock.
 */
export async function setOccurrencesResolved(
  resolved: boolean,
  noticeFilter: Prisma.Sql,
  occurrenceFilter: Prisma.Sql = Prisma.sql`TRUE`,
): Promise<void> {
  const resolvedAt = resolved
    ? Prisma.sql`NOW() AT TIME ZONE 'UTC'`
    : Prisma.sql`NULL`;
  const needsChange = resolved
    ? Prisma.sql`occurrences.resolved_at IS NULL`
    : Prisma.sql`occurrences.resolved_at IS NOT NULL`;

  await db.$executeRaw`
    WITH locked_notices AS MATERIALIZED (
      SELECT id FROM notices WHERE ${noticeFilter} ORDER BY id FOR NO KEY UPDATE
    )
    UPDATE occurrences
    SET resolved_at = ${resolvedAt}
    FROM locked_notices
    WHERE occurrences.notice_id = locked_notices.id
      AND ${needsChange}
      AND ${occurrenceFilter}`;
}
