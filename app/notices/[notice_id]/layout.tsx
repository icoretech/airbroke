import { cache, Suspense } from "react";
import Loading from "@/app/loading";
import AppBreadcrumbs from "@/components/layout/AppBreadcrumbs";
import { AppShell } from "@/components/layout/AppShell";
import { EditProjectButton } from "@/components/project/EditProjectButton";
import { requireSession } from "@/lib/auth/requireSession";
import { db } from "@/lib/db";
import { buildNoticeCrumbsById } from "@/lib/routing/breadcrumbs";

export default function NoticeLayout(
  props: LayoutProps<"/notices/[notice_id]">,
) {
  return (
    <Suspense fallback={<Loading />}>
      <NoticeLayoutContent {...props} />
    </Suspense>
  );
}

async function NoticeLayoutContent({
  children,
  params,
}: LayoutProps<"/notices/[notice_id]">) {
  await requireSession();
  const { notice_id } = await params;
  const getProjectIdForNotice = cache(async (id: string) => {
    const n = await db.notice.findUnique({
      where: { id },
      select: { project_id: true },
    });
    return n?.project_id ?? undefined;
  });
  const [projectId, crumbs] = await Promise.all([
    getProjectIdForNotice(notice_id),
    buildNoticeCrumbsById(notice_id),
  ]);
  return (
    <AppShell
      selectedProjectId={projectId}
      topbarBreadcrumbs={<AppBreadcrumbs items={crumbs} />}
      topbarSearchPlaceholder="Search occurrences…"
      topbarEndSlot={
        projectId ? <EditProjectButton projectId={projectId} /> : undefined
      }
    >
      {children}
    </AppShell>
  );
}
