export const PAGE_SIZE = 100;

export type Page<T> = {
  rows: T[];
  /** Rows matching the filters across all pages. */
  total: number;
  /** The page that was read, which can differ from the requested one. */
  page: number;
};

/**
 * Reads one page of a filtered list. A page past the end reads the last one, so
 * a stale link, or resolving the last row of the last page, still shows rows.
 */
export async function getPage<T>(
  requestedPage: number,
  count: () => Promise<number>,
  findMany: (range: { skip: number; take: number }) => Promise<T[]>,
): Promise<Page<T>> {
  const total = await count();
  const lastPage = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(requestedPage, lastPage);
  const rows = await findMany({
    skip: (page - 1) * PAGE_SIZE,
    take: PAGE_SIZE,
  });

  return { rows, total, page };
}
