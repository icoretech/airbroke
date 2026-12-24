// lib/intake/parseSentryEnvelope.ts

import { isRecord, recordOrEmpty } from "@/lib/intake/normalizeNoticeData";
import type {
  NoticeData,
  NoticeError,
  NoticeTrace,
} from "@/lib/intake/normalizeNoticeData";

type JsonRecord = Record<string, unknown>;

export class InvalidEnvelopeError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "InvalidEnvelopeError";
  }
}

export interface ParsedSentryNotice {
  notice: NoticeData;
  eventId?: string;
}

const NEWLINE = 0x0a;

/**
 * Parses a Sentry envelope and normalizes its `event` items into NoticeData
 * compatible with the Airbrake-like processing pipeline. Other item types are
 * skipped without looking at their payload.
 *
 * `parseEnvelope` from @sentry/core is not used because it decodes the payload
 * of every item without a positive length as JSON, attachments included.
 *
 * @throws InvalidEnvelopeError when the envelope or an event is malformed.
 */
export function parseSentryEnvelope(envelopeInput: string | Uint8Array): {
  header: JsonRecord;
  notices: ParsedSentryNotice[];
} {
  // Item lengths count bytes, not characters.
  const bytes = Buffer.from(envelopeInput);
  let offset = 0;

  function readLine(): Buffer {
    const newline = bytes.indexOf(NEWLINE, offset);
    const end = newline === -1 ? bytes.length : newline;
    const line = bytes.subarray(offset, end);
    offset = end + 1;
    return line;
  }

  function readPayload(length: unknown): Buffer {
    if (typeof length !== "number" || !Number.isInteger(length) || length < 0) {
      return readLine();
    }
    const end = offset + length;
    if (end > bytes.length) {
      throw new InvalidEnvelopeError("Item is longer than the envelope");
    }
    const payload = bytes.subarray(offset, end);
    offset = bytes[end] === NEWLINE ? end + 1 : end;
    return payload;
  }

  const header = parseRecord(readLine());
  const notices: ParsedSentryNotice[] = [];

  while (offset < bytes.length) {
    const headerLine = readLine();
    if (headerLine.toString("utf8").trim() === "") continue;

    const itemHeader = parseRecord(headerLine);
    const payload = readPayload(itemHeader.length);
    if (itemHeader.type !== "event") continue;

    const event = parseRecord(payload);
    notices.push({
      notice: sentryEventToNotice(event),
      ...(typeof event.event_id === "string"
        ? { eventId: event.event_id }
        : {}),
    });
  }

  return { header, notices };
}

function parseRecord(json: Buffer): JsonRecord {
  let value: unknown;
  try {
    value = JSON.parse(json.toString("utf8"));
  } catch {
    throw new InvalidEnvelopeError("Invalid JSON in envelope");
  }
  if (!isRecord(value)) {
    throw new InvalidEnvelopeError("Expected a JSON object in envelope");
  }
  return value;
}

function sentryEventToNotice(event: JsonRecord): NoticeData {
  const exceptions = recordsIn(event.exception);
  // The protocol lists the root cause first and the captured exception last.
  const captured = exceptions.at(-1);
  const causes = exceptions
    .slice(0, -1)
    .reverse()
    .map(({ type, value }) => ({ type, value }));

  const logentry = recordOrEmpty(event.logentry);
  const request = isRecord(event.request) ? event.request : undefined;
  const extra = recordOrEmpty(event.extra);

  const context: JsonRecord = {
    environment: toText(event.environment) || "unknown",
    release: event.release,
    transaction: event.transaction,
    logger: event.logger,
    level: event.level,
    platform: event.platform,
    tags: event.tags,
    ...(causes.length > 0 ? { causes } : {}),
    ...(logentry.params ? { message_params: logentry.params } : {}),
    // The names that Airbrake notifiers use, read by cURL and Replay.
    ...(request
      ? {
          url: request.url,
          httpMethod: request.method,
          headers: request.headers,
        }
      : {}),
  };

  return {
    errors: [captured ? exceptionToError(captured) : messageToError(event)],
    context,
    environment: recordOrEmpty(event.contexts),
    session: recordOrEmpty(event.user),
    params:
      request && Object.keys(extra).length > 0
        ? { ...request, extra }
        : (request ?? extra),
  };
}

function exceptionToError(exception: JsonRecord): NoticeError {
  return {
    type: toText(exception.type) || "Error",
    message: toText(exception.value) || "Unknown Sentry error",
    backtrace: toBacktrace(exception.stacktrace),
  };
}

/** Events without an exception, such as captureMessage without a stack. */
function messageToError(event: JsonRecord): NoticeError {
  const logentry = recordOrEmpty(event.logentry);
  const message = isRecord(event.message)
    ? toText(event.message.formatted) || toText(event.message.message)
    : toText(event.message);
  // Without `formatted`, store the template as it is, which keeps similar events
  // together. Its parameters are in the context.
  const text =
    toText(logentry.formatted) || toText(logentry.message) || message;
  const thread = recordsIn(event.threads).find(({ stacktrace }) =>
    isRecord(stacktrace),
  );

  return {
    type: text ? "Message" : "Error",
    message: text || "Unknown Sentry error",
    backtrace: toBacktrace(event.stacktrace ?? thread?.stacktrace),
  };
}

/** Sentry lists frames from caller to callee, Airbrake starts at the crash. */
function toBacktrace(stacktrace: unknown): NoticeTrace[] {
  const { frames } = recordOrEmpty(stacktrace);
  if (!Array.isArray(frames)) return [];

  return frames
    .filter(isRecord)
    .map((frame) => ({
      file: toText(frame.filename),
      line: typeof frame.lineno === "number" ? frame.lineno : 0,
      function: toText(frame.function),
    }))
    .reverse();
}

/** Interfaces such as `exception` are sent as `{ values: [...] }` or as a list. */
function recordsIn(value: unknown): JsonRecord[] {
  const values = isRecord(value) ? value.values : value;
  return Array.isArray(values) ? values.filter(isRecord) : [];
}

function toText(value: unknown): string {
  if (typeof value === "string") return value;
  return value === undefined || value === null ? "" : JSON.stringify(value);
}
