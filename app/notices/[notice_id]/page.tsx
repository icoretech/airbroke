// app/notices/[notice_id]/page.tsx

import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import CustomTimeAgo from "@/components/common/CustomTimeAgo";
import EnvironmentLabel from "@/components/common/EnvironmentLabel";
import OccurrencesTable from "@/components/notice/OccurrencesTable";
import StatusFilter from "@/components/notice/StatusFilter";
import RemarkThread from "@/components/remark/RemarkThread";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { requireSession } from "@/lib/auth/requireSession";
import { getNoticeById } from "@/lib/queries/notices";
import { getRemarkCountByNoticeId } from "@/lib/queries/remarks";
import { toOccurrenceSearchParams } from "@/lib/routing/routeSearchParams";
import Sort from "./Sort";
import type { Metadata } from "next";

export async function generateMetadata(
  props: PageProps<"/notices/[notice_id]">,
): Promise<Metadata> {
  await requireSession();
  const noticeId = (await props.params).notice_id;
  const notice = await getNoticeById(noticeId);
  if (!notice) return { title: "Notice not found" };
  return { title: `(${notice.project.name}) ${notice.kind}` };
}

// /notices/:notice_id
export default async function Notice(props: PageProps<"/notices/[notice_id]">) {
  await requireSession();
  const [resolvedSearchParams, resolvedParams] = await Promise.all([
    props.searchParams,
    props.params,
  ]);

  const notice = await getNoticeById(resolvedParams.notice_id);
  if (!notice) {
    notFound();
  }

  const remarkCount = await getRemarkCountByNoticeId(notice.id);

  return (
    <div className="flex flex-col gap-6">
      {/* Notice header */}
      <section className="rounded-xl border border-border bg-card p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0 flex-1">
            <div className="text-xs font-medium text-muted-foreground">
              Project
            </div>
            <Link
              href={`/projects/${notice.project.id}`}
              className="mt-1 block text-sm font-semibold text-foreground underline decoration-current underline-offset-4 wrap-anywhere hover:text-foreground/80"
            >
              {notice.project.organization} / {notice.project.name}
            </Link>

            <h1 className="mt-3 max-w-full text-xl font-semibold leading-tight text-foreground wrap-anywhere">
              {notice.kind}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2 lg:justify-end">
            <EnvironmentLabel env={notice.env} />
            <Badge variant="outline">
              Seen: {notice.seen_count.toString()}
            </Badge>
            <Badge variant="secondary">
              Updated <CustomTimeAgo date={new Date(notice.updated_at)} />
            </Badge>
          </div>
        </div>
      </section>

      {/* Remarks */}
      <Card>
        <CardHeader>
          <CardTitle>
            <h2>Remarks{remarkCount > 0 ? ` (${remarkCount})` : ""}</h2>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <RemarkThread noticeId={notice.id} projectId={notice.project_id} />
        </CardContent>
      </Card>

      {/* Occurrences */}
      <section className="rounded-xl sm:overflow-hidden sm:border sm:border-border sm:bg-card sm:shadow-sm">
        <div className="flex w-full flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-card px-4 py-3 shadow-xs sm:rounded-none sm:border-0 sm:border-b sm:border-border sm:bg-transparent sm:shadow-none">
          <h2 className="text-sm font-semibold text-foreground">Occurrences</h2>
          <div className="flex flex-wrap items-center gap-2">
            <Suspense>
              <StatusFilter />
              <Sort />
            </Suspense>
          </div>
        </div>

        <OccurrencesTable
          noticeId={notice.id}
          searchParams={toOccurrenceSearchParams(resolvedSearchParams)}
        />
      </section>
    </div>
  );
}
