import crypto from "node:crypto";
import { db } from "@/lib/db";
import { Prisma } from "@/prisma/generated/client";
import type { NoticeError } from "@/lib/intake/normalizeNoticeData";
import type { Project } from "@/prisma/generated/client";

// kind and env share a unique btree index with a row limit of 2,704 bytes. A
// UTF-16 code unit takes at most 3 bytes in UTF-8.
const MAX_KIND_LENGTH = 500;
const MAX_ENV_LENGTH = 128;

const MAX_ATTEMPTS = 3;

// Prisma's defaults (2s to get a connection, 5s to finish) would drop events
// that only have to wait for a busy pool or a locked notice.
const TRANSACTION_OPTIONS = { maxWait: 60_000, timeout: 60_000 };

/**
 * Runs the operation again after a unique violation (P2002) or after PostgreSQL
 * aborted it because of a deadlock or serialization failure (P2034).
 */
async function retryConflicts<T>(operation: () => Promise<T>): Promise<T> {
  for (let attempt = 1; ; attempt++) {
    try {
      return await operation();
    } catch (error) {
      if (
        attempt === MAX_ATTEMPTS ||
        !(error instanceof Prisma.PrismaClientKnownRequestError) ||
        (error.code !== "P2002" && error.code !== "P2034")
      ) {
        throw error;
      }
      console.debug(
        `Intake failed due to ${error.code}. Retrying... attempts left: ${MAX_ATTEMPTS - attempt}`,
      );
    }
  }
}

export interface UpsertNoticeOccurrenceInput {
  readonly project: Project;
  readonly error: NoticeError;
  readonly context: Record<string, unknown>;
  readonly environment: Record<string, unknown>;
  readonly session: Record<string, unknown>;
  readonly requestParams: Record<string, unknown>;
}

// PostgreSQL text cannot hold NUL, and jsonb also rejects lone surrogates.
function sanitizeText(value: string): string {
  return value.replaceAll("\0", "\uFFFD").toWellFormed();
}

function toPrismaJson(
  value: unknown,
): Prisma.InputJsonValue | null | undefined {
  if (value === null) {
    return null;
  }
  if (typeof value === "string") {
    return sanitizeText(value);
  }
  if (typeof value === "boolean") {
    return value;
  }
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : null;
  }
  if (Array.isArray(value)) {
    return value.map((item) => toPrismaJson(item) ?? null);
  }
  if (value instanceof Date) {
    return value.toJSON();
  }
  if (typeof value === "object") {
    const result: Record<string, Prisma.InputJsonValue | null> = {};
    for (const [key, item] of Object.entries(value)) {
      const jsonValue = toPrismaJson(item);
      if (jsonValue !== undefined) {
        result[sanitizeText(key)] = jsonValue;
      }
    }
    return result;
  }
  return undefined;
}

export async function upsertNoticeOccurrence({
  project,
  error,
  context,
  environment,
  session,
  requestParams,
}: UpsertNoticeOccurrenceInput): Promise<void> {
  const type = sanitizeText(error.type);
  const kind = type.slice(0, MAX_KIND_LENGTH).toWellFormed();
  const message = sanitizeText(error.message);
  const env = sanitizeText(
    typeof context.environment === "string" ? context.environment : "unknown",
  )
    .slice(0, MAX_ENV_LENGTH)
    .toWellFormed();
  const messageHash = crypto
    .createHash("sha256")
    .update(message, "utf8")
    .digest("hex");
  const payload = {
    backtrace: toPrismaJson(error.backtrace) ?? [],
    context:
      toPrismaJson(
        kind === type ? context : { ...context, original_type: type },
      ) ?? {},
    environment: toPrismaJson(environment) ?? {},
    session: toPrismaJson(session) ?? {},
    params: toPrismaJson(requestParams) ?? {},
  };

  // Scalar foreign keys and a select without relations let Prisma use
  // INSERT ... ON CONFLICT for both upserts.
  await retryConflicts(() =>
    db.$transaction(async (tx) => {
      const notice = await tx.notice.upsert({
        where: {
          project_id_env_kind: { project_id: project.id, env, kind },
        },
        create: { project_id: project.id, env, kind },
        update: { seen_count: { increment: 1 } },
        select: { id: true },
      });

      await tx.occurrence.upsert({
        where: {
          notice_id_message_hash: {
            notice_id: notice.id,
            message_hash: messageHash,
          },
        },
        create: {
          notice_id: notice.id,
          message,
          message_hash: messageHash,
          ...payload,
        },
        update: {
          resolved_at: null,
          seen_count: { increment: 1 },
          updated_at: new Date(),
        },
        select: { id: true },
      });
    }, TRANSACTION_OPTIONS),
  );
}
