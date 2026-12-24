// @vitest-environment node

import { describe, expect, it } from "vitest";
import {
  InvalidEnvelopeError,
  parseSentryEnvelope,
} from "@/lib/intake/parseSentryEnvelope";
import { recordedRequest } from "@/lib/replay/recordedRequest";

const sampleEnvelope = [
  '{"sdk":{"name":"sentry.javascript.node","version":"10.30.0"},"sent_at":"2025-01-01T00:00:00.000Z"}',
  '{"type":"event"}',
  '{"event_id":"abc123","environment":"test-env","release":"airbroke-test@1.0.0","platform":"node","logger":"console","level":"error","transaction":"/test","user":{"id":"user-1"},"request":{"url":"https://example.com"},"exception":{"values":[{"type":"Error","value":"boom","stacktrace":{"frames":[{"filename":"/app/index.js","function":"main","lineno":10,"colno":5}]}}]}}',
  '{"type":"span"}',
  '{"span_id":"deadbeef"}',
].join("\n");

function parseEvent(event: Record<string, unknown>) {
  const { notices } = parseSentryEnvelope(
    ["{}", '{"type":"event"}', JSON.stringify(event)].join("\n"),
  );
  expect(notices).toHaveLength(1);
  return notices[0].notice;
}

describe("parseSentryEnvelope", () => {
  it("normalizes a Sentry event into NoticeData", () => {
    const { header, notices } = parseSentryEnvelope(sampleEnvelope);

    expect(header.sdk).toMatchObject({ name: "sentry.javascript.node" });
    expect(notices).toHaveLength(1);

    const { notice, eventId } = notices[0];
    expect(eventId).toBe("abc123");
    expect(notice.context.environment).toBe("test-env");
    expect(notice.context.release).toBe("airbroke-test@1.0.0");
    expect(notice.errors[0]?.message).toBe("boom");
    expect(notice.errors[0]?.type).toBe("Error");
    expect(notice.errors[0]?.backtrace[0]?.file).toBe("/app/index.js");
    expect(notice.session.id).toBe("user-1");
    expect(notice.params.url).toBe("https://example.com");
  });

  it("stores the captured exception and keeps its causes in the context", () => {
    const notice = parseEvent({
      exception: {
        values: [
          { type: "Error", value: "root" },
          { type: "RangeError", value: "middle" },
          {
            type: "TypeError",
            value: "outer",
            stacktrace: { frames: [{ filename: "outer.js", lineno: 3 }] },
          },
        ],
      },
    });

    expect(notice.errors).toEqual([
      {
        type: "TypeError",
        message: "outer",
        backtrace: [{ file: "outer.js", line: 3, function: "" }],
      },
    ]);
    expect(notice.context.causes).toEqual([
      { type: "RangeError", value: "middle" },
      { type: "Error", value: "root" },
    ]);
  });

  it("starts the backtrace at the frame that raised the error", () => {
    const frames = ["entry", "middle", "crash"].map((name) => ({
      function: name,
    }));
    const notice = parseEvent({
      exception: { values: [{ type: "E", stacktrace: { frames } }] },
    });

    expect(notice.errors[0].backtrace.map((trace) => trace.function)).toEqual([
      "crash",
      "middle",
      "entry",
    ]);
  });

  it.each([
    ["message", { message: "plain" }, "Message", "plain"],
    [
      "message object",
      { message: { formatted: "hello b", message: "hello %s" } },
      "Message",
      "hello b",
    ],
    [
      "formatted logentry",
      { logentry: { formatted: "hello b", message: "hello %s" } },
      "Message",
      "hello b",
    ],
    [
      "logentry template",
      { logentry: { message: "hello %s", params: ["b"] } },
      "Message",
      "hello %s",
    ],
    [
      "exception list",
      { exception: [{ type: "GoError", value: "flat" }] },
      "GoError",
      "flat",
    ],
    [
      "exception without a type",
      { exception: { values: [{ type: null, value: "captured message" }] } },
      "Error",
      "captured message",
    ],
    ["empty event", {}, "Error", "Unknown Sentry error"],
  ])("reads the text of an event with a %s", (_name, event, type, message) => {
    expect(parseEvent(event).errors).toMatchObject([{ type, message }]);
  });

  it("keeps the parameters and the thread stack of a message event", () => {
    const notice = parseEvent({
      logentry: { message: "hello %s", params: ["b"] },
      threads: {
        values: [
          { id: 1 },
          { stacktrace: { frames: [{ function: "a" }, { function: "b" }] } },
        ],
      },
    });

    expect(notice.context.message_params).toEqual(["b"]);
    expect(notice.errors[0].backtrace[0].function).toBe("b");
  });

  it("keeps extra data next to the request data", () => {
    const request = { url: "https://example.com/x" };
    const extra = { book_id: 22 };

    expect(parseEvent({ request, extra }).params).toEqual({
      ...request,
      extra,
    });
    expect(parseEvent({ request, extra: {} }).params).toEqual(request);
    expect(parseEvent({ extra }).params).toEqual(extra);
  });

  it("records the request for cURL and Replay", () => {
    const { context } = parseEvent({
      request: {
        url: "https://shop.example.com/checkout?id=7",
        method: "POST",
        headers: { "content-type": "application/json" },
      },
    });

    expect(recordedRequest(context)).toMatchObject({
      url: new URL("https://shop.example.com/checkout?id=7"),
      method: "POST",
      headers: { "content-type": "application/json" },
    });
    expect(recordedRequest(parseEvent({}).context)).toBeNull();
  });

  it("tolerates unexpected field types", () => {
    const notice = parseEvent({
      event_id: 5,
      environment: 7,
      user: "u",
      request: [],
      extra: null,
      contexts: "c",
      exception: {
        values: [
          { type: "E", value: { a: 1 }, stacktrace: { frames: [null, {}] } },
          "not an exception",
        ],
      },
    });

    expect(notice).toMatchObject({
      errors: [
        {
          type: "E",
          message: '{"a":1}',
          backtrace: [{ file: "", line: 0, function: "" }],
        },
      ],
      context: { environment: "7" },
      environment: {},
      session: {},
      params: {},
    });
  });

  describe("envelope format", () => {
    const event = '{"message":"caf\u00e9 \ud83d\ude00"}';
    const eventLength = Buffer.byteLength(event);

    it.each([
      [
        "a zero-length attachment",
        `{}\n{"type":"event"}\n${event}\n{"type":"attachment","length":0}\n\n`,
      ],
      [
        "a zero-length attachment without a final newline",
        `{}\n{"type":"event"}\n${event}\n{"type":"attachment","length":0}\n`,
      ],
      [
        "an attachment without a length",
        `{}\n{"type":"event"}\n${event}\n{"type":"attachment"}\nplain text\n`,
      ],
      [
        "an attachment with newlines before the event",
        `{}\n{"type":"attachment","length":8}\na\n{"b"\n\n\n{"type":"event"}\n${event}`,
      ],
      [
        "a length in bytes",
        `{}\n{"type":"event","length":${eventLength}}\n${event}\n{"type":"session"}\n{}`,
      ],
    ])("accepts %s", (_name, envelope) => {
      for (const input of [envelope, new TextEncoder().encode(envelope)]) {
        const { notices } = parseSentryEnvelope(input);
        expect(notices.map(({ notice }) => notice.errors[0].message)).toEqual([
          "caf\u00e9 \ud83d\ude00",
        ]);
      }
    });

    it.each([
      ["header only", "{}"],
      ["session", '{}\n{"type":"session"}\n{"sid":"a"}\n'],
      ["client report", '{}\n{"type":"client_report"}\nnot json'],
    ])("accepts an envelope without events: %s", (_name, envelope) => {
      expect(parseSentryEnvelope(envelope).notices).toEqual([]);
    });

    it.each([
      ["an empty body", ""],
      ["plain text", "not json"],
      ["a header that is not an object", "[]"],
      ["a broken item header", '{}\n{"type":'],
      ["a broken event", '{}\n{"type":"event"}\n{"message":'],
      ["an event that is not an object", '{}\n{"type":"event"}\nnull'],
      ["an event without a payload", '{}\n{"type":"event"}'],
      ["a length beyond the end", '{}\n{"type":"event","length":99}\n{}'],
    ])("rejects %s", (_name, envelope) => {
      expect(() => parseSentryEnvelope(envelope)).toThrow(InvalidEnvelopeError);
    });
  });
});
