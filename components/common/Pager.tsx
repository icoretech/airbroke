"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Button, buttonVariants } from "@/components/ui/button";
import { PAGE_SIZE } from "@/lib/queries/pagination";
import { generateUpdatedURLWithRemovals } from "@/lib/routing/generateUpdatedUrlWithRemovals";

function PagerLink({
  label,
  page,
  isAvailable,
}: {
  label: string;
  page: number;
  isAvailable: boolean;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  if (!isAvailable) {
    return (
      <Button variant="outline" size="sm" disabled>
        {label}
      </Button>
    );
  }

  return (
    <Link
      href={generateUpdatedURLWithRemovals(pathname, searchParams, {
        page: page === 1 ? undefined : String(page),
      })}
      className={buttonVariants({ variant: "outline", size: "sm" })}
    >
      {label}
    </Link>
  );
}

export default function Pager({
  page,
  total,
}: {
  page: number;
  total: number;
}) {
  if (total <= PAGE_SIZE) return null;

  const first = (page - 1) * PAGE_SIZE + 1;
  const last = Math.min(page * PAGE_SIZE, total);

  return (
    <nav
      aria-label="Pagination"
      className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:border-t sm:border-border"
    >
      <p className="text-xs text-muted-foreground">
        Showing {first}-{last} of {total}
      </p>
      <div className="flex items-center gap-2">
        <PagerLink label="Previous" page={page - 1} isAvailable={page > 1} />
        <PagerLink label="Next" page={page + 1} isAvailable={last < total} />
      </div>
    </nav>
  );
}
