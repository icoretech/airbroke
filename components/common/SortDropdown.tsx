"use client";

import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { generateUpdatedURLWithRemovals } from "@/lib/routing/generateUpdatedUrlWithRemovals";

type SortDirection = "asc" | "desc";

interface SortDropdownProps<T extends string> {
  readonly attributes: readonly T[];
  readonly defaultAttr: T;
  readonly defaultDir: SortDirection;
}

function findSortAttribute<T extends string>(
  value: string | null,
  attributes: readonly T[],
  defaultAttr: T,
): T {
  for (const attr of attributes) {
    if (attr === value) {
      return attr;
    }
  }

  return defaultAttr;
}

function parseSortDirection(
  value: string | null,
  defaultDir: SortDirection,
): SortDirection {
  return value === "asc" || value === "desc" ? value : defaultDir;
}

function sortLabel(value: string): string {
  return value.replace("_", " ");
}

export default function SortDropdown<T extends string>({
  attributes,
  defaultAttr,
  defaultDir,
}: SortDropdownProps<T>) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const effectiveAttr = findSortAttribute(
    searchParams.get("sortAttr"),
    attributes,
    defaultAttr,
  );
  const effectiveDir = parseSortDirection(
    searchParams.get("sortDir"),
    defaultDir,
  );

  function toggleSort(attr: T): SortDirection {
    return effectiveAttr === attr && effectiveDir === "asc" ? "desc" : "asc";
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" size="sm" />}>
        <ArrowUpDown data-icon="inline-start" />
        <span className="flex items-center gap-1">
          Sort: <span className="capitalize">{sortLabel(effectiveAttr)}</span>{" "}
          {effectiveDir === "asc" ? (
            <ArrowUp className="size-3.5" aria-hidden="true" />
          ) : (
            <ArrowDown className="size-3.5" aria-hidden="true" />
          )}
          <span className="sr-only">
            {effectiveDir === "asc" ? "ascending" : "descending"}
          </span>
        </span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Sort by</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuRadioGroup value={effectiveAttr}>
            {attributes.map((attr) => {
              const nextDir = toggleSort(attr);
              const isActive = effectiveAttr === attr;
              const href = generateUpdatedURLWithRemovals(
                pathname,
                searchParams,
                {
                  sortAttr: attr,
                  sortDir: nextDir,
                },
              );

              return (
                <DropdownMenuRadioItem
                  closeOnClick
                  key={attr}
                  value={attr}
                  render={<Link href={href} />}
                >
                  <span className="capitalize">{sortLabel(attr)}</span>
                  {isActive && (
                    <DropdownMenuShortcut>
                      {effectiveDir.toUpperCase()}
                    </DropdownMenuShortcut>
                  )}
                </DropdownMenuRadioItem>
              );
            })}
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem
            render={
              <Link
                href={generateUpdatedURLWithRemovals(
                  pathname,
                  searchParams,
                  {},
                  ["sortAttr", "sortDir"],
                )}
                className="flex w-full"
              />
            }
          >
            Clear sorting
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
