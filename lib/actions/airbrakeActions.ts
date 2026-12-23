// lib/actions/airbrakeActions.ts

"use server";

import { Notifier as AirbrakeNodeNotifier } from "@airbrake/node";
import { revalidateProjectShellPaths } from "@/lib/actions/revalidateProjectShellPaths";
import { getTestProject } from "@/lib/actions/testProject";

export async function sendAirbrakeNodeException(projectId: string) {
  const { origin, apiKey } = await getTestProject(projectId);

  const airbrake = new AirbrakeNodeNotifier({
    projectId: 1,
    projectKey: apiKey,
    environment: "test",
    host: origin,
    remoteConfig: false,
    performanceStats: false,
    queryStats: false,
    queueStats: false,
  });

  try {
    throw new Error("[AirbrakeNode] This is a test exception from Airbroke");
  } catch (err) {
    await airbrake.notify(err);
  }

  revalidateProjectShellPaths(projectId);
}
