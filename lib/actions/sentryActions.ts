// lib/actions/sentryActions.ts

"use server";

import { revalidateProjectShellPaths } from "@/lib/actions/revalidateProjectShellPaths";
import { getTestProject } from "@/lib/actions/testProject";
import { sendSentryTestEvent } from "@/lib/integrations/testEvent";
import type { TestEventResult } from "@/lib/integrations/testEvent";

export async function sendSentryNodeException(
  projectId: string,
): Promise<TestEventResult> {
  const project = await getTestProject(projectId);
  if (!project.ok) return project;
  const { origin, host, apiKey } = project;

  // Use the CommonJS entry so Turbopack doesn't parse the Sentry CLI's .d.cts as ESM.
  const { init }: typeof import("@sentry/node") = require("@sentry/node");
  // Sentry's DSN validation requires a numeric projectId in debug builds.
  // We use a placeholder DSN and route real ingestion via `tunnel`.
  const dsn = `https://${apiKey}@${host}/1`;
  const tunnel = `${origin}/api/sentry/${encodeURIComponent(projectId)}/envelope?sentry_key=${encodeURIComponent(apiKey)}`;

  const client = init({
    dsn,
    environment: "test",
    release: "airbroke-test@1.0.0",
    tunnel,
    tracesSampleRate: 0,
    sampleRate: 1,
    sendClientReports: false,
    dataCollection: {
      userInfo: false,
      cookies: false,
      httpHeaders: false,
      httpBodies: [],
      urlQueryParams: false,
      genAI: { inputs: false, outputs: false },
      databaseQueryData: false,
      graphQL: { document: false, variables: false },
    },
    defaultIntegrations: false,
    integrations: [],
  });

  const result = await sendSentryTestEvent(
    client,
    new Error("[Sentry Node] This is a test exception from Airbroke"),
  );

  if (result.ok) revalidateProjectShellPaths(projectId);
  return result;
}
