// @vitest-environment node

import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import packageJson from "@/package.json";
import prismaConfig from "@/prisma.config";

const read = (file: string) =>
  readFileSync(new URL(`../../${file}`, import.meta.url), "utf8");

describe("deployment manifests", () => {
  it("declares the program that runs the Prisma seed", () => {
    const [program] = prismaConfig.migrations?.seed?.split(" ") ?? [];

    expect(packageJson.devDependencies).toHaveProperty([String(program)]);
  });

  it("migrates every Heroku release with the Prisma CLI and database TLS", () => {
    const app = JSON.parse(read("app.json"));

    expect(app.env).toMatchObject({
      YARN2_SKIP_PRUNING: { value: "true" },
      PGSSLMODE: { value: "no-verify" },
    });
    // Heroku's generator returns 64 hex characters, not a base64 AES key.
    expect(app.env.NEXT_SERVER_ACTIONS_ENCRYPTION_KEY).not.toHaveProperty(
      "generator",
    );
    expect(app).not.toHaveProperty("scripts");
    expect(read("Procfile").trim().split("\n")).toEqual([
      "release: yarn db:migrate",
      "web: yarn start",
    ]);
  });

  it("listens on every IPv4 interface in the published image", () => {
    const runner = read("Dockerfile").split("AS runner")[1];

    expect(runner).toContain("ENV HOSTNAME=0.0.0.0");
  });
});
