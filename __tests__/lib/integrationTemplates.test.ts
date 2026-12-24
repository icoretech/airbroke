// @vitest-environment node

import { spawn } from "node:child_process";
import { mkdtemp, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { startCaptureServer } from "@/__tests__/helpers/captureServer";
import {
  iosObjectiveCTemplate,
  iosSwiftTemplate,
  rubyTemplate,
} from "@/lib/integrations/airbrakeConfigTemplates";
import { sentryNodeTemplate } from "@/lib/integrations/sentryConfigTemplates";

describe("generated Sentry Node.js snippet", () => {
  let directory: string;

  beforeEach(async () => {
    directory = await mkdtemp(join(tmpdir(), "airbroke-snippet-"));
    await symlink(
      join(process.cwd(), "node_modules"),
      join(directory, "node_modules"),
    );
  });

  afterEach(() => rm(directory, { recursive: true, force: true }));

  async function runSnippet(applicationCode: string) {
    const server = await startCaptureServer({ responseStatus: 200 });
    try {
      const file = join(directory, "app.mjs");
      const setup = sentryNodeTemplate
        .replaceAll("{REPLACE_AIRBROKE_URL}", server.baseUrl)
        .replaceAll("{REPLACE_AIRBROKE_HOST}", new URL(server.baseUrl).host)
        .replaceAll("{REPLACE_PROJECT_ID}", "p1")
        .replaceAll("{REPLACE_PROJECT_KEY}", "k1");
      await writeFile(file, `${setup}\n${applicationCode}\n`);
      const child = spawn(process.execPath, [file], { stdio: "ignore" });
      const exitCode = await new Promise<number | null>((resolve, reject) => {
        child.on("error", reject);
        child.on("exit", resolve);
      });
      return {
        exitCode,
        envelopes: server.requests.map(({ bodyText }) => bodyText),
      };
    } finally {
      await server.close();
    }
  }

  it.each([
    ["an uncaught exception", 'throw new Error("outer", { cause });'],
    [
      "an unhandled rejection",
      'Promise.reject(new Error("outer", { cause }));',
    ],
  ])(
    "reports %s with its cause and still exits with 1",
    async (_name, code) => {
      const { exitCode, envelopes } = await runSnippet(
        `const cause = new Error("inner cause");\n${code}\nsetTimeout(() => {}, 20_000);`,
      );
      expect(exitCode).toBe(1);
      expect(envelopes).toHaveLength(2);
      const reported = envelopes.filter((text) => text.includes('"outer"'));
      expect(reported).toHaveLength(1);
      expect(reported[0]).toContain('"inner cause"');
      for (const envelope of envelopes) {
        expect(envelope).toContain('"type":"event"');
        expect(envelope).not.toContain('"type":"session"');
      }
    },
  );

  it("exits normally when the application does not fail", async () => {
    const { exitCode, envelopes } = await runSnippet("");
    expect(exitCode).toBe(0);
    expect(envelopes).toHaveLength(1);
  });
});

describe("generated Airbrake snippets", () => {
  it("does not reference optional Ruby constants in the filter", () => {
    expect(rubyTemplate).toContain(
      "%w[ActiveRecord::ConcurrentMigrationError Sidekiq::Shutdown PG::ConnectionBad]",
    );
    expect(rubyTemplate).not.toMatch(/\[ActiveRecord::[^\]]+,/);
  });

  it("leaves the Ruby filter once a notice is ignored", () => {
    // airbrake-ruby raises when the rest of the block reads such a notice, and
    // that error would replace the application's own exception.
    expect(rubyTemplate).toContain("next notice.ignore!");
  });

  it.each([
    ["Swift", iosSwiftTemplate],
    ["Objective-C", iosObjectiveCTemplate],
  ])("states the api. host and crash-report limits for %s", (_name, code) => {
    expect(code).toContain("https://api.{REPLACE_AIRBROKE_HOST}");
    expect(code).toContain("ios-reports");
    expect(code).toContain("not supported");
  });
});
