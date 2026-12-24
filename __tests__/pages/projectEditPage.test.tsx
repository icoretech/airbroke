import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import ProjectEditPage from "@/app/projects/[project_id]/edit/page";
import type { ReactNode } from "react";
import type { Project } from "@/prisma/generated/client";

const { editFormProps, getProjectByIdMock } = vi.hoisted(() => ({
  editFormProps: vi.fn(),
  getProjectByIdMock: vi.fn(),
}));

vi.mock("@/lib/actions/projectActions", () => ({ updateProject: vi.fn() }));
vi.mock("@/lib/auth/requireSession", () => ({ requireSession: vi.fn() }));
vi.mock("@/lib/queries/projects", () => ({
  getProjectById: getProjectByIdMock,
}));
vi.mock("@/components/project/Overview", () => ({
  default: ({ repositoryOverride }: { repositoryOverride: ReactNode }) => (
    <main>{repositoryOverride}</main>
  ),
}));
vi.mock("@/components/project/EditForm", async (importOriginal) => {
  const { default: EditForm } =
    await importOriginal<typeof import("@/components/project/EditForm")>();
  return {
    default: (props: Parameters<typeof EditForm>[0]) => {
      editFormProps(props);
      return <EditForm {...props} />;
    },
  };
});

const project: Project = {
  id: "project-1",
  name: "alpha",
  organization: "Example org",
  api_key: "sample-key",
  repo_provider: "github",
  repo_provider_api_key: "sample-provider-key",
  repo_provider_api_secret: "sample-provider-secret",
  repo_branch: "main",
  repo_issue_tracker: null,
  repo_url: null,
  notices_count: BigInt(0),
  paused: false,
  created_at: new Date(0),
  updated_at: new Date(0),
};

function page(overrides?: Partial<Project>) {
  getProjectByIdMock.mockResolvedValue({ ...project, ...overrides });
  return ProjectEditPage({
    params: Promise.resolve({ project_id: project.id }),
    searchParams: Promise.resolve({}),
  });
}

const input = (name: string) =>
  screen.getByRole<HTMLInputElement>("textbox", { name });

describe("project edit page", () => {
  beforeEach(() => vi.clearAllMocks());
  afterEach(cleanup);

  test("shows the saved values when the kept page is reopened", async () => {
    const { rerender } = render(await page());
    fireEvent.change(input("Name"), { target: { value: "typed" } });

    rerender(await page({ name: "beta" }));
    expect(input("Name").value).toBe("beta");
  });

  test("keeps a draft when only the intake state changes", async () => {
    const { rerender } = render(await page());
    fireEvent.change(input("Name"), { target: { value: "draft" } });

    rerender(await page({ paused: true, updated_at: new Date(1) }));
    expect(input("Name").value).toBe("draft");
  });

  test("sends the form neither provider nor URL credentials", async () => {
    render(
      await page({
        repo_url: "https://user:token@github.com/Org/Repo.git",
        repo_issue_tracker: "git@github.com:Org/Repo.git",
      }),
    );

    expect(editFormProps.mock.calls[0]?.[0].project).toEqual({
      id: project.id,
      organization: project.organization,
      name: project.name,
      repo_url: "https://github.com/Org/Repo",
      repo_branch: "main",
      repo_issue_tracker: "https://github.com/Org/Repo",
    });
  });
});
