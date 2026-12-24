BEGIN;

-- A running previous version reads "occurrences", writes it, and then updates
-- "notices" through its trigger, all in one transaction. Lock in that order, and
-- take the strongest lock this migration needs at once: upgrading it later
-- deadlocks with a transaction that has already read the table.
LOCK TABLE "occurrences" IN ACCESS EXCLUSIVE MODE;
LOCK TABLE "notices" IN SHARE ROW EXCLUSIVE MODE;

-- AlterTable
-- "updated_at" is the last-seen time. It is now written by intake only.
ALTER TABLE "occurrences" ALTER COLUMN "updated_at" SET DEFAULT CURRENT_TIMESTAMP;

-- CreateIndex
CREATE INDEX "occurrences_notice_id_updated_at_idx" ON "occurrences"("notice_id", "updated_at");

-- CreateIndex
-- Without it, deleting occurrences scans all bookmarks once per occurrence.
CREATE INDEX "occurrence_bookmarks_occurrence_id_idx" ON "occurrence_bookmarks"("occurrence_id");

-- Supports the EXISTS checks in sync_notices_resolved_at(). Partial indexes are
-- not declared in schema.prisma.
CREATE INDEX "occurrences_unresolved_notice_id_idx" ON "occurrences"("notice_id") WHERE "resolved_at" IS NULL;

-- Count events only. Resolving or reinstating updates a row without a new event.
-- A WHEN clause that uses OLD cannot be shared with INSERT.
DROP TRIGGER "after_occurrence" ON "occurrences";

CREATE TRIGGER "after_occurrence_insert"
  AFTER INSERT ON "occurrences"
  FOR EACH ROW
  EXECUTE FUNCTION update_hourly_occurrences();

CREATE TRIGGER "after_occurrence_seen"
  AFTER UPDATE ON "occurrences"
  FOR EACH ROW
  WHEN (NEW."seen_count" > OLD."seen_count")
  EXECUTE FUNCTION update_hourly_occurrences();

-- Sync notices.resolved_at once per statement instead of once per row.
DROP TRIGGER "trg_sync_notice_resolved_at" ON "occurrences";
DROP FUNCTION sync_notice_resolved_at();

CREATE FUNCTION sync_notices_resolved_at() RETURNS trigger AS $$
DECLARE
  notice_ids TEXT[];
BEGIN
  SELECT array_agg(DISTINCT notice_id) INTO notice_ids FROM changed_occurrences;

  -- INSERT ... ON CONFLICT DO UPDATE fires both the INSERT and the UPDATE
  -- trigger, one of them without rows.
  IF notice_ids IS NULL THEN
    RETURN NULL;
  END IF;

  -- Lock in a separate statement, so that the checks below run with a snapshot
  -- taken after any concurrent change to the same notices has committed.
  PERFORM 1 FROM notices WHERE id = ANY(notice_ids) ORDER BY id FOR NO KEY UPDATE;

  UPDATE notices
  SET resolved_at = NULL
  WHERE id = ANY(notice_ids)
    AND resolved_at IS NOT NULL
    AND EXISTS (
      SELECT 1 FROM occurrences
      WHERE occurrences.notice_id = notices.id AND occurrences.resolved_at IS NULL
    );

  -- Prisma stores and reads these columns as UTC.
  UPDATE notices
  SET resolved_at = NOW() AT TIME ZONE 'UTC'
  WHERE id = ANY(notice_ids)
    AND resolved_at IS NULL
    AND NOT EXISTS (
      SELECT 1 FROM occurrences
      WHERE occurrences.notice_id = notices.id AND occurrences.resolved_at IS NULL
    );

  RETURN NULL;
END;
$$ LANGUAGE plpgsql;

-- Triggers with transition tables accept neither several events nor a column list.
CREATE TRIGGER "sync_notices_resolved_at_insert"
  AFTER INSERT ON "occurrences"
  REFERENCING NEW TABLE AS changed_occurrences
  FOR EACH STATEMENT
  EXECUTE FUNCTION sync_notices_resolved_at();

CREATE TRIGGER "sync_notices_resolved_at_update"
  AFTER UPDATE ON "occurrences"
  REFERENCING NEW TABLE AS changed_occurrences
  FOR EACH STATEMENT
  EXECUTE FUNCTION sync_notices_resolved_at();

CREATE TRIGGER "sync_notices_resolved_at_delete"
  AFTER DELETE ON "occurrences"
  REFERENCING OLD TABLE AS changed_occurrences
  FOR EACH STATEMENT
  EXECUTE FUNCTION sync_notices_resolved_at();

-- Failed intake used to leave notices without occurrences, which nothing in the
-- UI can resolve. Skip recent ones: a process that still runs the previous
-- version may be about to insert the occurrence.
DELETE FROM "notices"
WHERE "created_at" < (NOW() AT TIME ZONE 'UTC') - INTERVAL '1 hour'
  AND NOT EXISTS (SELECT 1 FROM "occurrences" WHERE "occurrences"."notice_id" = "notices"."id")
  AND NOT EXISTS (SELECT 1 FROM "remarks" WHERE "remarks"."notice_id" = "notices"."id");

-- Repair notices that concurrent changes left out of sync.
UPDATE "notices"
SET "resolved_at" = NULL
WHERE "resolved_at" IS NOT NULL
  AND EXISTS (
    SELECT 1 FROM "occurrences"
    WHERE "occurrences"."notice_id" = "notices"."id" AND "occurrences"."resolved_at" IS NULL
  );

UPDATE "notices"
SET "resolved_at" = NOW() AT TIME ZONE 'UTC'
WHERE "resolved_at" IS NULL
  AND NOT EXISTS (
    SELECT 1 FROM "occurrences"
    WHERE "occurrences"."notice_id" = "notices"."id" AND "occurrences"."resolved_at" IS NULL
  );

COMMIT;
