// lib/actions/airbrakeActions.ts

"use server";

import { Notifier as AirbrakeNodeNotifier } from "@airbrake/node";
import { revalidateProjectShellPaths } from "@/lib/actions/revalidateProjectShellPaths";
import { getTestProject } from "@/lib/actions/testProject";
import { airbrakeTestResult } from "@/lib/integrations/testEvent";
import type { TestEventResult } from "@/lib/integrations/testEvent";

type NotifierOptions = ConstructorParameters<typeof AirbrakeNodeNotifier>[0];

// The constructor registers process-wide handlers and the SDK cannot dispose of
// them, so Airbroke's own errors would be sent to the tested project.
function createDetachedNotifier(options: NotifierOptions) {
  const events = ["beforeExit", "uncaughtException", "unhandledRejection"];
  const before = events.map((event) => new Set(process.listeners(event)));
  const notifier = new AirbrakeNodeNotifier(options);
  events.forEach((event, index) => {
    for (const listener of process.listeners(event)) {
      if (!before[index].has(listener)) process.off(event, listener);
    }
  });
  return notifier;
}

export async function sendAirbrakeNodeException(
  projectId: string,
): Promise<TestEventResult> {
  const project = await getTestProject(projectId);
  if (!project.ok) return project;

  const airbrake = createDetachedNotifier({
    projectId: 1,
    projectKey: project.apiKey,
    environment: "test",
    host: project.origin,
    remoteConfig: false,
    performanceStats: false,
    queryStats: false,
    queueStats: false,
  });

  const result = airbrakeTestResult(
    await airbrake.notify(
      new Error("[AirbrakeNode] This is a test exception from Airbroke"),
    ),
  );

  if (result.ok) revalidateProjectShellPaths(projectId);
  return result;
}
