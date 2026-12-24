// @vitest-environment node

import { randomUUID } from "node:crypto";
import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";
import {
  createProject,
  deleteProject,
  deleteProjectNotices,
  setProjectPaused,
  updateProject,
} from "@/lib/actions/projectActions";
import { autolink } from "@/lib/autolink";
import { db } from "@/lib/db";
import { composeFileUrl } from "@/lib/gitProvider";
import {
  createNotice,
  createProject as createProjectRow,
} from "../factories/prismaFactories";
import type { Prisma } from "@/prisma/generated/client";

const { randomIntMock } = vi.hoisted(() => ({ randomIntMock: vi.fn() }));

vi.mock("node:crypto", async (importOriginal) => {
  const actual = await importOriginal<typeof import("node:crypto")>();
  randomIntMock.mockImplementation(actual.randomInt);
  return { ...actual, randomInt: randomIntMock };
});
vi.mock("next/cache", () => ({
  cacheLife: vi.fn(),
  cacheTag: vi.fn(),
  refresh: vi.fn(),
  revalidatePath: vi.fn(),
  updateTag: vi.fn(),
}));
vi.mock("next/navigation", () => ({
  redirect: (url: string) => {
    throw new Error(`redirect:${url}`);
  },
  unstable_rethrow: vi.fn(),
}));
vi.mock("@/lib/actions/requireAuth", () => ({ requireAuth: vi.fn() }));

const projectIds: string[] = [];

function form(fields: Record<string, string>) {
  const formData = new FormData();
  for (const [key, value] of Object.entries(fields)) formData.set(key, value);
  return formData;
}

const read = (id: string) => db.project.findUniqueOrThrow({ where: { id } });

/** Runs the real action and returns the row that its redirect points to. */
async function create(repository_url: string) {
  const redirected = await createProject(
    { error: null, lastUrl: "" },
    form({ repository_url }),
  ).catch((error: Error) => error.message);
  const id = String(redirected).match(/^redirect:\/projects\/(.+)\/edit$/)?.[1];
  if (!id) throw new Error(`Not created: ${JSON.stringify(redirected)}`);
  projectIds.push(id);
  return read(id);
}

async function createRow(
  overrides?: Partial<Prisma.ProjectUncheckedCreateInput>,
) {
  const project = await createProjectRow(overrides);
  projectIds.push(project.id);
  return project;
}

function update(projectId: string, fields: Record<string, string>) {
  return updateProject({}, form({ projectId, ...fields }));
}

const saved = (id: string) => `redirect:/projects/${id}`;

describe("project actions against PostgreSQL", () => {
  let repo: string;

  beforeEach(() => {
    repo = `Repo-${randomUUID()}`;
  });

  afterAll(async () => {
    await db.project.deleteMany({ where: { id: { in: projectIds } } });
  });

  describe("createProject", () => {
    it.each([
      ["https://github.com/Org/REPO", "https://github.com/Org/REPO", "Org"],
      ["https://github.com/Org/REPO.git", "https://github.com/Org/REPO", "Org"],
      ["git@github.com:Org/REPO.git", "https://github.com/Org/REPO", "Org"],
      [
        "ssh://git@github.com:2222/Org/REPO.git",
        "https://github.com/Org/REPO",
        "Org",
      ],
      [
        "https://github.com/Org/REPO/tree/main",
        "https://github.com/Org/REPO",
        "Org",
      ],
      [
        "https://user:token@github.com/Org/REPO",
        "https://github.com/Org/REPO",
        "Org",
      ],
      [
        "https://gitlab.com/Org/sub/REPO",
        "https://gitlab.com/Org/sub/REPO",
        "Org/sub",
      ],
    ])("stores a usable web URL for %s", async (input, url, organization) => {
      const project = await create(input.replace("REPO", repo));
      const webUrl = url.replace("REPO", repo);

      expect(project).toMatchObject({
        name: repo,
        organization,
        repo_url: webUrl,
        repo_issue_tracker: null,
      });
      const blob = url.includes("gitlab") ? "/-/blob" : "/blob";
      expect(composeFileUrl(project, "README.md")).toBe(
        `${webUrl}${blob}/main/README.md`,
      );
    });

    it("does not turn ordinary terms in remarks into links", async () => {
      const project = await create(`https://github.com/org/${repo}`);
      const links = autolink("UTF-8 and #42", {
        repoUrl: project.repo_url,
        repoIssueTracker: project.repo_issue_tracker,
      }).filter((node) => typeof node !== "string");

      expect(links).toHaveLength(1);
      expect(links[0]).toMatchObject({
        props: { href: `https://github.com/org/${repo}/issues/42` },
      });
    });

    it("creates same-named repositories of different organizations", async () => {
      const first = await create(`https://github.com/org-a/${repo}`);
      const second = await create(`https://gitlab.com/org-b/sub/${repo}`);
      const third = await create(`https://github.com/org-b/sub-${repo}`);
      const fourth = await create(`https://gitlab.com/org-b/sub/${repo}`);

      expect(first.name).toBe(repo);
      expect(second.name).toBe(`org-b-sub-${repo}`);
      expect(third.name).toBe(`sub-${repo}`);
      expect(fourth.name).toMatch(new RegExp(`^org-b-sub-${repo}-\\w{8}$`));
    });

    it("creates a blank project when its random name is taken", async () => {
      randomIntMock.mockReturnValueOnce(987654321);
      await createRow({ name: "project987654321" });

      expect((await create("")).name).toMatch(/^project-\w{8}$/);
    });
  });

  describe("updateProject", () => {
    it("clears emptied URL fields and leaves absent ones alone", async () => {
      const { id } = await createRow({
        repo_url: "https://github.com/a/b",
        repo_issue_tracker: "https://github.com/a/b/issues",
      });

      await expect(
        update(id, { organization: "a", name: repo }),
      ).rejects.toThrow(saved(id));
      expect(await read(id)).toMatchObject({
        name: repo,
        repo_url: "https://github.com/a/b",
        repo_issue_tracker: "https://github.com/a/b/issues",
      });

      await expect(
        update(id, {
          organization: "a",
          name: repo,
          repo_url: " ",
          repo_issue_tracker: "",
        }),
      ).rejects.toThrow(saved(id));
      expect(await read(id)).toMatchObject({
        repo_url: null,
        repo_issue_tracker: null,
      });
    });

    it("saves a project that still holds SSH clone URLs", async () => {
      const { id } = await createRow({
        repo_url: "git@github.com:Org/Repo.git",
        repo_issue_tracker: "git@github.com:Org/Repo.git",
      });

      await expect(
        update(id, {
          organization: "Org",
          name: repo,
          repo_url: "git@github.com:Org/Repo.git",
          repo_issue_tracker: "git@github.com:Org/Repo.git",
        }),
      ).rejects.toThrow(saved(id));
      expect(await read(id)).toMatchObject({
        repo_url: "https://github.com/Org/Repo",
        repo_issue_tracker: "https://github.com/Org/Repo",
      });
    });

    it("does not store credentials", async () => {
      const { id } = await createRow();
      await expect(
        update(id, {
          organization: "Org",
          name: repo,
          repo_url: "https://user:token@github.com/Org/Repo",
          repo_issue_tracker: "https://user:token@jira.example.com/browse",
        }),
      ).rejects.toThrow(saved(id));
      expect(await read(id)).toMatchObject({
        repo_url: "https://github.com/Org/Repo",
        repo_issue_tracker: "https://jira.example.com/browse",
      });
    });

    it.each(["javascript:alert(1)", "github.com/no/scheme"])(
      "rejects %s and returns the submitted values",
      async (url) => {
        const { id, name } = await createRow();
        const result = await update(id, {
          organization: "Org",
          name: repo,
          repo_url: url,
          repo_issue_tracker: url,
          repo_provider_api_key: "sample-key",
        });

        expect(result.errors).toEqual({
          repo_url: ["repo_url must be a valid URL"],
          repo_issue_tracker: ["repo_issue_tracker must be a valid URL"],
        });
        expect(result.values).toEqual({
          organization: "Org",
          name: repo,
          repo_url: url,
          repo_branch: "",
          repo_issue_tracker: url,
        });
        expect((await read(id)).name).toBe(name);
      },
    );

    it("derives the provider only from a changed, recognized URL", async () => {
      const { id } = await createRow({ repo_url: "https://github.com/x/y" });
      const save = async (repo_url: string) => {
        await expect(
          update(id, { organization: "x", name: repo, repo_url }),
        ).rejects.toThrow(saved(id));
        return (await read(id)).repo_provider;
      };

      expect(await save("https://bitbucket.org/x/y")).toBe("bitbucket");
      expect(await save("https://git.company.com/x/y")).toBe("bitbucket");
      expect(await save("https://gitea.example.com/x/y")).toBe("gitea");

      await db.project.update({
        where: { id },
        data: { repo_provider: "gogs" },
      });
      expect(await save("https://gitea.example.com/x/y.git")).toBe("gogs");
    });

    it("reports a taken name on the name field", async () => {
      const taken = await createRow();
      const { id } = await createRow();
      const result = await update(id, {
        organization: "Org",
        name: taken.name,
        repo_branch: "develop",
      });

      expect(result.error).toBeUndefined();
      expect(result.errors).toEqual({ name: ["This name is already in use"] });
      expect(result.values).toMatchObject({
        name: taken.name,
        repo_branch: "develop",
      });
    });

    it("explains that the project is gone", async () => {
      const result = await update(randomUUID(), {
        organization: "Org",
        name: repo,
        repo_url: "https://github.com/x/y",
      });
      expect(result.error).toBe("This project no longer exists.");
    });
  });

  it("sets the requested intake state however often it is sent", async () => {
    const { id } = await createRow();
    await setProjectPaused(id, true);
    await setProjectPaused(id, true);
    expect((await read(id)).paused).toBe(true);
    await setProjectPaused(id, false);
    expect((await read(id)).paused).toBe(false);

    await expect(
      setProjectPaused(id, "yes" as unknown as boolean),
    ).rejects.toThrow("Invalid intake status.");
    await expect(setProjectPaused(randomUUID(), true)).rejects.toThrow(
      "Project not found.",
    );
  });

  it("deletes a project and accepts that it is already gone", async () => {
    const { id } = await createRow();
    await expect(deleteProject(id)).rejects.toThrow("redirect:/projects");
    expect(await db.project.count({ where: { id } })).toBe(0);
    await expect(deleteProject(id)).rejects.toThrow("redirect:/projects");
  });
});

describe("deleting all errors of a project", () => {
  it("locks notices in ID order, as resolving does, so both can run at once", async () => {
    const project = await createRow();
    const first = `a-${randomUUID()}`;
    const last = `b-${randomUUID()}`;
    // Insert against the ID order, so that a plain scan meets `last` first.
    await createNotice(project.id, { id: last, kind: "Last" });
    await createNotice(project.id, { id: first, kind: "First" });
    let deletion: Promise<unknown> | undefined;

    await db.$transaction(
      async (tx) => {
        const [{ pid }] = await tx.$queryRaw<[{ pid: number }]>`
          SELECT pg_backend_pid() AS pid FROM notices WHERE id = ${first} FOR UPDATE`;
        deletion = deleteProjectNotices(project.id);
        deletion.catch(() => undefined);
        await vi.waitFor(
          async () => {
            // Not through `tx`: a transaction keeps one activity snapshot.
            const [{ waiting }] = await db.$queryRaw<[{ waiting: bigint }]>`
              SELECT count(*) AS waiting FROM pg_stat_activity
              WHERE ${pid}::int = ANY(pg_blocking_pids(pid))`;
            expect(waiting).toBe(BigInt(1));
          },
          { timeout: 5_000 },
        );
        // Deadlocks if the waiting deletion already holds this row.
        await tx.$queryRaw`SELECT 1 FROM notices WHERE id = ${last} FOR UPDATE`;
      },
      { timeout: 20_000 },
    );

    await deletion;
    expect(await db.notice.count({ where: { project_id: project.id } })).toBe(
      0,
    );
  });

  it("is not cut off by a transaction timeout", async () => {
    const project = await createRow();
    const notice = await createNotice(project.id);
    let deletion: Promise<unknown> | undefined;

    await db.$transaction(
      async (tx) => {
        await tx.$queryRaw`SELECT 1 FROM notices WHERE id = ${notice.id} FOR UPDATE`;
        deletion = deleteProjectNotices(project.id);
        deletion.catch(() => undefined);
        // Prisma's default transaction timeout is 5 seconds.
        await new Promise((resolve) => setTimeout(resolve, 6_000));
      },
      { timeout: 20_000 },
    );

    await deletion;
    expect(await db.notice.count({ where: { project_id: project.id } })).toBe(
      0,
    );
  });
});
