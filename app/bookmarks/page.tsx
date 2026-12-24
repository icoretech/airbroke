// app/bookmarks/page.tsx

import BookmarksTable from "@/components/bookmarks/BookmarksTable";
import { requireSession } from "@/lib/auth/requireSession";
import { getSingleSearchParam } from "@/lib/routing/routeSearchParams";

export default async function Bookmarks(props: PageProps<"/bookmarks">) {
  await requireSession();
  const searchParams = await props.searchParams;
  const searchQuery = getSingleSearchParam(searchParams, "searchQuery");
  return <BookmarksTable searchQuery={searchQuery} />;
}
