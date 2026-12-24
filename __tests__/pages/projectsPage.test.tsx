import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, test, vi } from "vitest";
import { db } from "@/lib/db";
import { createNotice, createProject } from "../factories/prismaFactories";
import type { ReactNode } from "react";

vi.mock("server-only", () => ({}));
vi.mock("next/cache", () => ({ cacheLife: vi.fn(), cacheTag: vi.fn() }));
vi.mock("@/lib/auth/requireSession", () => ({
  requireSession: async () => ({ user: { id: "user-1" } }),
}));
vi.mock("@/components/layout/AppShell", () => ({
  AppShell: ({ children }: { children: ReactNode }) => children,
}));
vi.mock("@/components/project/CreateProjectDialog", () => ({
  default: () => null,
}));

import Projects from "@/app/projects/page";

const projectIds: string[] = [];

afterEach(async () => {
  await db.project.deleteMany({ where: { id: { in: projectIds.splice(0) } } });
});

async function renderProjectRow(project: { id: string; name: string }) {
  projectIds.push(project.id);
  const html = renderToStaticMarkup(
    await Projects({
      params: Promise.resolve({}),
      searchParams: Promise.resolve({ searchQuery: project.name }),
    }),
  );
  const document = new DOMParser().parseFromString(html, "text/html");
  const link = document.querySelector(`a[href="/projects/${project.id}"]`);
  if (!link) throw new Error("Project row not found");
  return link;
}

describe("Projects", () => {
  test("marks a project healthy once every notice is resolved", async () => {
    const project = await createProject();
    const notice = await createNotice(project.id);
    await createNotice(project.id, { resolved_at: new Date() });

    const active = await renderProjectRow(project);
    expect(active.querySelector(".fill-status-error")).not.toBeNull();
    expect(active.textContent).toContain("1unresolved notice");

    await db.notice.update({
      where: { id: notice.id },
      data: { resolved_at: new Date() },
    });

    const healthy = await renderProjectRow(project);
    expect(healthy.querySelector(".fill-status-error")).toBeNull();
    expect(healthy.querySelector(".fill-status-healthy")).not.toBeNull();
    expect(healthy.textContent).toContain("0unresolved notices");
  });

  test("searches for an underscore literally", async () => {
    const suffix = crypto.randomUUID();
    const similar = await createProject({ name: `apiXcore ${suffix}` });
    projectIds.push(similar.id);

    const link = await renderProjectRow(
      await createProject({ name: `api_core ${suffix}` }),
    );

    expect(link.closest("ul")?.querySelectorAll("li")).toHaveLength(1);
  });

  test("states that a project is paused and hides the decorative chart", async () => {
    const project = await createProject({ paused: true });

    const link = await renderProjectRow(project);

    expect(link.textContent).toContain("Paused");
    const canvas = link.closest("li")?.querySelector("canvas");
    expect(canvas?.closest('[aria-hidden="true"]')).not.toBeNull();
    expect(canvas?.getAttribute("role")).toBeNull();
  });
});
