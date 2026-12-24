import { requireAuth } from "@/lib/actions/requireAuth";
import { db } from "@/lib/db";

// Only the operator can choose where the server-side SDKs send test events.
export async function getTestProject(projectId: string) {
  await requireAuth();
  const url = URL.parse(process.env.BETTER_AUTH_URL ?? "");
  if (
    !url ||
    !["http:", "https:"].includes(url.protocol) ||
    url.username ||
    url.password
  ) {
    return {
      ok: false as const,
      error:
        "Set BETTER_AUTH_URL to the application URL before sending test events.",
    };
  }
  if (typeof projectId !== "string" || !projectId)
    throw new Error("Invalid project.");
  const project = await db.project.findUniqueOrThrow({
    where: { id: projectId },
    select: { api_key: true },
  });
  return {
    ok: true as const,
    origin: url.origin,
    host: url.host,
    apiKey: project.api_key,
  };
}
