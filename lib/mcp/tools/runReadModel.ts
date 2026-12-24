import { McpReadModelError } from "@/lib/mcp/readModels/errors";
import { buildToolError } from "@/lib/mcp/toolResult";

export async function runReadModel(
  readModel: () => Promise<unknown>,
): Promise<unknown> {
  try {
    return await readModel();
  } catch (error) {
    if (error instanceof McpReadModelError) {
      return buildToolError(error.message, error.details);
    }

    // The MCP SDK would copy error.message, which can name the database host,
    // into the tool result.
    logUnexpectedError(error);
    return buildToolError("Internal error");
  }
}

function logUnexpectedError(error: unknown) {
  // Prisma failures are already logged by the client's own event handlers.
  if (error instanceof Error && error.name.startsWith("PrismaClient")) {
    return;
  }

  console.error({
    source: "mcp",
    event: "Tool failed",
    name: error instanceof Error ? error.name : typeof error,
    // Stack frames only: like lib/auth/logging.ts, never log the message.
    stack:
      error instanceof Error
        ? error.stack?.split("\n").filter((line) => /^\s+at /.test(line))
        : undefined,
  });
}
