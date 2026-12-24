// @vitest-environment node

import { randomUUID } from "node:crypto";
import { NextRequest } from "next/server";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import {
  createNotice,
  createOccurrence,
  createProject,
} from "@/__tests__/factories/prismaFactories";
import { POST } from "@/app/api/mcp/route";
import { db } from "@/lib/db";
import type { Prisma } from "@/prisma/generated/client";

const projectIds: string[] = [];

async function newProject(
  overrides?: Partial<Prisma.ProjectUncheckedCreateInput>,
) {
  const project = await createProject(overrides);
  projectIds.push(project.id);
  return project;
}

async function callTool(name: string, args: Record<string, unknown>) {
  const res = await POST(
    new NextRequest("http://localhost/api/mcp", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        accept: "application/json, text/event-stream",
        authorization: "Bearer test-mcp-key",
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        method: "tools/call",
        params: { name, arguments: args },
      }),
    }),
  );
  const text = await res.text();
  const data = text.split("\n").find((line) => line.startsWith("data: "));
  return JSON.parse(data ? data.slice("data: ".length) : text).result as {
    isError?: boolean;
    // biome-ignore lint/suspicious/noExplicitAny: tool payloads vary per test
    structuredContent: any;
  };
}

beforeEach(() => {
  process.env.AIRBROKE_MCP_API_KEY = "test-mcp-key";
});

afterAll(async () => {
  await db.project.deleteMany({ where: { id: { in: projectIds } } });
});

describe("MCP search terms", () => {
  const token = randomUUID().slice(0, 8);
  const kinds = {
    namespaced: `App\\Exceptions\\Payment${token}`,
    underscore: `user_id_${token}`,
    lookalike: `userXidX${token}`,
    percent: `100% ${token}`,
  };
  let projectId = "";
  let noticeId = "";

  beforeAll(async () => {
    const project = await newProject({ organization: `my_org_${token}` });
    projectId = project.id;
    for (const kind of Object.values(kinds)) {
      const notice = await createNotice(project.id, { kind });
      await createOccurrence(notice.id, { message: `message of ${kind}` });
      if (kind === kinds.namespaced) noticeId = notice.id;
    }
    const lookalikeOrg = await newProject({ organization: `myXorgX${token}` });
    const notice = await createNotice(lookalikeOrg.id, { kind: `X${token}` });
    await createOccurrence(notice.id);
  });

  it.each([
    [kinds.namespaced, [kinds.namespaced]],
    ["Exceptions\\Pay", [kinds.namespaced]],
    ["USER_ID", [kinds.underscore]],
    ["%", [kinds.percent]],
  ])(
    "lists notices whose kind contains %j literally",
    async (search, expected) => {
      const { structuredContent } = await callTool("airbroke_list_notices", {
        project_id: projectId,
        search,
      });

      expect(
        structuredContent.notices.map(
          (notice: { kind: string }) => notice.kind,
        ),
      ).toEqual(expected);
    },
  );

  it("finds occurrences by a message with a backslash", async () => {
    const found = await callTool("airbroke_list_occurrences", {
      notice_id: noticeId,
      search: kinds.namespaced,
    });
    const wildcard = await callTool("airbroke_list_occurrences", {
      notice_id: noticeId,
      search: "message_of",
    });

    expect(found.structuredContent.occurrences).toHaveLength(1);
    expect(wildcard.structuredContent.occurrences).toHaveLength(0);
  });

  it("searches literally and echoes the query unescaped", async () => {
    const { structuredContent } = await callTool("airbroke_search", {
      query: kinds.namespaced,
    });

    expect(structuredContent.query).toBe(kinds.namespaced);
    expect(structuredContent.matches).toHaveLength(1);
  });

  it("matches the organization filter exactly apart from case", async () => {
    const { structuredContent } = await callTool("airbroke_search", {
      query: token,
      organization: `MY_ORG_${token}`,
    });

    expect(structuredContent.matches).toHaveLength(4);
    expect(
      structuredContent.matches.every(
        (match: { notice: { project_id: string } }) =>
          match.notice.project_id === projectId,
      ),
    ).toBe(true);
  });

  it("lists projects by a literal organization", async () => {
    const { structuredContent } = await callTool("airbroke_list_projects", {
      organization: `my_org_${token}`,
    });

    expect(
      structuredContent.projects.map((project: { id: string }) => project.id),
    ).toEqual([projectId]);
  });
});

describe("MCP project references", () => {
  const name = `web-${randomUUID().slice(0, 8)}`;
  const organization = `zzz-${name}`;
  let exact: Awaited<ReturnType<typeof newProject>>;

  beforeAll(async () => {
    // These sort before the exact project and fill the candidate list.
    for (let index = 0; index < 10; index++) {
      await newProject({
        name: `legacy-${name}-${index}`,
        organization: `aaa-${name}`,
      });
    }
    await newProject({ name: `${name}-admin`, organization: `000-${name}` });
    exact = await newProject({ name, organization });
  });

  it.each([
    ["the exact name", name, "name_exact"],
    ["another case", name.toUpperCase(), "name_exact"],
    ["organization/name", `${organization}/${name}`, "org_name_exact"],
  ])(
    "resolves %s among many partial matches",
    async (_, reference, matched_by) => {
      const { structuredContent } = await callTool("airbroke_get_project", {
        project_id: reference,
      });

      expect(structuredContent).toMatchObject({
        project: { id: exact.id },
        matched_by,
      });
    },
  );

  it("does not call a partial organization/name match exact", async () => {
    const partial = await newProject({
      name: `${name}x`,
      organization: `partial-${name}`,
    });

    const { structuredContent } = await callTool("airbroke_get_project", {
      project_id: `partial-${name}/${name}`,
    });

    expect(structuredContent).toMatchObject({
      project: { id: partial.id },
      matched_by: "name_contains",
    });
  });

  it("returns the exact project's own key in the setup guide", async () => {
    const { structuredContent } = await callTool("airbroke_get_setup_guide", {
      project_id: name,
      sdk: "sentry",
    });

    expect(structuredContent.project_id).toBe(exact.id);
    expect(structuredContent.snippets[0].code).toContain(exact.api_key);
  });

  it("does not pick a partial match when there are too many", async () => {
    const result = await callTool("airbroke_get_project", {
      // Only `${name}-admin` starts with this, but eleven projects contain it.
      project_id: `${name}-`,
    });

    expect(result.isError).toBe(true);
    expect(result.structuredContent.error).toBe("Project lookup is ambiguous");
    expect(result.structuredContent.details.candidates).toHaveLength(5);
  });

  it("treats names that differ only in case as ambiguous", async () => {
    const twin = `Twin-${randomUUID()}`;
    await newProject({ name: twin });
    await newProject({ name: twin.toLowerCase() });

    const exactCase = await callTool("airbroke_get_project", {
      project_id: twin,
    });
    const otherCase = await callTool("airbroke_get_project", {
      project_id: twin.toUpperCase(),
    });

    expect(exactCase.structuredContent.project.name).toBe(twin);
    expect(otherCase.structuredContent.error).toBe(
      "Project lookup is ambiguous",
    );
  });
});

describe("MCP paging", () => {
  it("returns every notice once when the sort values are equal", async () => {
    const project = await newProject();
    await db.notice.createMany({
      data: Array.from({ length: 300 }, (_, index) => ({
        project_id: project.id,
        env: "test",
        kind: `Paged${index}`,
      })),
    });

    const seen: string[] = [];
    for (let offset = 0; offset < 300; offset += 50) {
      const { structuredContent } = await callTool("airbroke_list_notices", {
        project_id: project.id,
        sort_attr: "seen_count",
        limit: 50,
        offset,
      });
      seen.push(
        ...structuredContent.notices.map((notice: { id: string }) => notice.id),
      );
    }

    expect(seen).toHaveLength(300);
    expect(new Set(seen).size).toBe(300);
  });
});

describe("MCP occurrence details", () => {
  it("reads severity and language from Sentry's level and platform", async () => {
    const project = await newProject();
    const notice = await createNotice(project.id);
    await createOccurrence(notice.id, {
      message: "sentry",
      context: { level: "fatal", platform: "node" },
    });
    await createOccurrence(notice.id, {
      message: "airbrake",
      context: {
        severity: "critical",
        language: "Ruby",
        level: "ignored",
        platform: "ignored",
      },
    });

    const { structuredContent } = await callTool("airbroke_get_notice", {
      notice_id: notice.id,
    });

    expect(structuredContent.latest_occurrences).toHaveLength(2);
    expect(structuredContent.latest_occurrences).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          message: "sentry",
          severity: "fatal",
          language: "node",
        }),
        expect.objectContaining({
          message: "airbrake",
          severity: "critical",
          language: "Ruby",
        }),
      ]),
    );
  });
});

describe("airbroke_get_project repository URLs", () => {
  it("does not return credentials stored in older rows", async () => {
    const project = await newProject({
      repo_url: "https://user:s3cret@github.com/org/repo.git",
      repo_issue_tracker: "https://user:s3cret@tracker.example.com/browse",
    });

    const result = await callTool("airbroke_get_project", {
      project_id: project.id,
    });

    expect(result.structuredContent.project).toMatchObject({
      repo_url: "https://github.com/org/repo",
      repo_issue_tracker: "https://tracker.example.com/browse",
    });
    expect(JSON.stringify(result)).not.toContain("s3cret");
  });
});
