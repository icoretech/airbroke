// app/projects/page.tsx

import Link from "next/link";
import { TbFileAlert } from "react-icons/tb";
import CounterLabel from "@/components/common/CounterLabel";
import OccurrencesChartBackground from "@/components/common/OccurrencesChartBackground";
import PingDot from "@/components/common/PingDot";
import AppBreadcrumbs from "@/components/layout/AppBreadcrumbs";
import { AppShell } from "@/components/layout/AppShell";
import CreateProjectDialog from "@/components/project/CreateProjectDialog";
import { buttonVariants } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { requireSession } from "@/lib/auth/requireSession";
import { getUnresolvedNoticeCounts } from "@/lib/queries/notices";
import { cachedProjectChartOccurrencesData } from "@/lib/queries/projectChartOccurrences";
import { getProjects } from "@/lib/queries/projects";
import { buildProjectsIndexCrumbs } from "@/lib/routing/breadcrumbs";
import { getSingleSearchParam } from "@/lib/routing/routeSearchParams";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return { title: "Projects" };
}

// /projects
export default async function Projects(props: PageProps<"/projects">) {
  await requireSession();
  const resolvedSearchParams = await props.searchParams;
  const currentSearchTerm =
    getSingleSearchParam(resolvedSearchParams, "searchQuery") ?? "";
  // shadcn/sidebar is managed at app/projects/layout.tsx

  const projects = await getProjects(currentSearchTerm);

  const crumbs = buildProjectsIndexCrumbs();

  if (projects.length === 0) {
    if (currentSearchTerm) {
      return (
        <AppShell
          activeSection="projects"
          topbarBreadcrumbs={<AppBreadcrumbs items={crumbs} />}
        >
          <Empty className="py-10">
            <EmptyMedia variant="icon">
              <TbFileAlert className="size-8" />
            </EmptyMedia>
            <EmptyTitle>No results</EmptyTitle>
            <EmptyDescription>
              No projects match "{currentSearchTerm}". Try different keywords or
              clear the search.
            </EmptyDescription>
            <EmptyContent>
              <div className="flex max-w-full flex-wrap items-center justify-center gap-3">
                <Link
                  href="/projects"
                  className={buttonVariants({
                    variant: "outline",
                    className: "w-36",
                  })}
                >
                  Clear search
                </Link>
                <CreateProjectDialog className="w-36" />
              </div>
            </EmptyContent>
          </Empty>
        </AppShell>
      );
    }

    return (
      <AppShell
        activeSection="projects"
        topbarBreadcrumbs={<AppBreadcrumbs items={crumbs} />}
      >
        <Empty>
          <EmptyMedia variant="icon">
            <TbFileAlert className="size-8" />
          </EmptyMedia>
          <EmptyTitle>No projects</EmptyTitle>
          <EmptyDescription>
            Create your first project to start tracking errors.
          </EmptyDescription>
          <EmptyContent>
            <div className="flex max-w-full flex-wrap items-center justify-center gap-3">
              <Link
                href="/bookmarks"
                className={buttonVariants({
                  variant: "outline",
                  className: "w-36",
                })}
              >
                Bookmarks
              </Link>
              <CreateProjectDialog className="w-36" />
            </div>
          </EmptyContent>
        </Empty>
      </AppShell>
    );
  }

  const [unresolvedCounts, projectsWithChartData] = await Promise.all([
    getUnresolvedNoticeCounts(),
    Promise.all(
      projects.map(async (project) => {
        const chartData = await cachedProjectChartOccurrencesData(project.id);
        return { ...project, chartData };
      }),
    ),
  ]);

  return (
    <AppShell
      activeSection="projects"
      topbarBreadcrumbs={<AppBreadcrumbs items={crumbs} />}
    >
      <ul className="divide-y divide-white/5">
        {projectsWithChartData.map((project) => {
          // Decide color class
          const unresolvedCount = unresolvedCounts.get(project.id) ?? 0;
          const colorKey = project.paused
            ? "gray"
            : unresolvedCount === 0
              ? "green"
              : "red";
          const badgeLabel = `${project.organization} / ${project.name}`;

          return (
            <li key={project.id} className="relative hover:bg-airbroke-800">
              {/* Chart as background */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0"
              >
                <OccurrencesChartBackground chartData={project.chartData} />
              </div>

              <Link
                href={`/projects/${project.id}`}
                className="relative z-10 block p-4 sm:px-6 lg:px-8"
              >
                <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
                  <span className="relative z-10 inline-flex min-w-0 max-w-full items-center gap-1.5 rounded-md bg-gray-900/70 px-2 py-1 text-xs font-medium text-white">
                    {/* Dot with ping animation */}
                    <PingDot color={colorKey} />
                    {project.paused && <span className="sr-only">Paused</span>}
                    <span className="min-w-0 wrap-anywhere">{badgeLabel}</span>
                  </span>

                  {/* Right side: CounterLabel */}
                  <div className="relative z-10">
                    <CounterLabel counter={unresolvedCount} />
                    <span className="sr-only">
                      unresolved {unresolvedCount === 1 ? "notice" : "notices"}
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </AppShell>
  );
}
