// lib/generateUpdatedUrl.ts

import type { Route } from "next";
import type { ReadonlyURLSearchParams } from "next/navigation";

/**
 * Sets search params for a changed search, filter or sort. Those make another
 * page number meaningless, so `page` is dropped unless it is one of the changes.
 */
export function generateUpdatedURL(
  pathname: string,
  currentParams: URLSearchParams | ReadonlyURLSearchParams,
  newParams: Record<string, string>,
) {
  // Copy existing search params
  const updatedParams = new URLSearchParams(currentParams.toString());
  updatedParams.delete("page");

  // Overwrite with new params
  for (const key in newParams) {
    updatedParams.set(key, newParams[key]);
  }

  // Return a typed route string
  return `${pathname}?${updatedParams.toString()}` as Route;
}
