import type { Client } from "@sentry/core";

export type TestEventResult = { ok: true } | { ok: false; error: string };

// notify() resolves even when the notice was rejected or never sent.
export function airbrakeTestResult(notice: { error?: Error }): TestEventResult {
  if (!notice.error) return { ok: true };
  return { ok: false, error: notice.error.message || "event not delivered" };
}

// flush() and close() report success for rejected events and dead hosts, so
// delivery is confirmed only by the response to this very event.
export async function sendSentryTestEvent(
  client: Client | undefined,
  error: Error,
): Promise<TestEventResult> {
  if (!client) return { ok: false, error: "the Sentry SDK did not start" };

  let answered = false;
  let statusCode: number | undefined;
  client.on("afterSendEvent", (_event, response) => {
    answered = true;
    statusCode = response.statusCode;
  });
  client.captureException(error);
  await client.close(5000);

  if (statusCode === undefined) {
    return {
      ok: false,
      error: answered
        ? "could not reach Airbroke"
        : "no response from Airbroke within 5 seconds",
    };
  }
  if (statusCode < 200 || statusCode >= 300) {
    return { ok: false, error: `Airbroke answered with HTTP ${statusCode}` };
  }
  return { ok: true };
}
