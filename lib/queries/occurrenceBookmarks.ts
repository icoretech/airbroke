// lib/queries/occurrenceBookmarks.ts

import { db } from "@/lib/db";
import { escapeLike } from "@/lib/queries/escapeLike";
import type { Prisma } from "@/prisma/generated/client";

const bookmarkListSelect = {
  occurrence_id: true,
  occurrence: {
    select: {
      id: true,
      message: true,
      seen_count: true,
      created_at: true,
      updated_at: true,
      notice: {
        select: {
          kind: true,
          env: true,
          project: { select: { id: true, name: true, organization: true } },
        },
      },
    },
  },
} satisfies Prisma.OccurrenceBookmarkSelect;

type BookmarkListItem = Prisma.OccurrenceBookmarkGetPayload<{
  select: typeof bookmarkListSelect;
}>;

/**
 * Retrieves the occurrence bookmarks of a given user, newest first,
 * optionally filtered by a search query that matches the occurrence message or notice kind.
 *
 * @param userId - The user ID
 * @param searchQuery - Optional partial string to match occurrence messages or notice kind
 * @returns Promise resolving to a list of bookmarks
 */
export async function getOccurrenceBookmarks(
  userId?: string,
  searchQuery?: string,
): Promise<BookmarkListItem[]> {
  if (!userId) {
    return [];
  }

  const whereObject: Prisma.OccurrenceBookmarkWhereInput = {
    user_id: userId,
    ...(searchQuery && {
      OR: [
        {
          occurrence: {
            message: {
              contains: escapeLike(searchQuery),
              mode: "insensitive",
            },
          },
        },
        {
          occurrence: {
            notice: {
              kind: {
                contains: escapeLike(searchQuery),
                mode: "insensitive",
              },
            },
          },
        },
      ],
    }),
  };

  return db.occurrenceBookmark.findMany({
    where: whereObject,
    orderBy: [{ created_at: "desc" }, { occurrence_id: "asc" }],
    select: bookmarkListSelect,
  });
}

/**
 * Checks whether an occurrence bookmark exists for the given user and occurrence IDs.
 *
 * @param userId - The user's ID
 * @param occurrenceId - The occurrence's ID
 * @returns Promise resolving to a boolean indicating whether a bookmark exists
 */
export async function checkOccurrenceBookmarkExistence(
  userId: string | undefined,
  occurrenceId: string,
): Promise<boolean> {
  if (!userId || !occurrenceId) {
    return false;
  }

  const bookmark = await db.occurrenceBookmark.findFirst({
    where: { user_id: userId, occurrence_id: occurrenceId },
  });

  return Boolean(bookmark);
}

/**
 * Returns a set of occurrence IDs that the given user has bookmarked
 * among the provided occurrence IDs.
 */
export async function getBookmarkedOccurrenceIds(
  userId: string | undefined,
  occurrenceIds: string[],
): Promise<Set<string>> {
  if (!userId || occurrenceIds.length === 0) {
    return new Set();
  }

  const bookmarks = await db.occurrenceBookmark.findMany({
    where: {
      user_id: userId,
      occurrence_id: { in: occurrenceIds },
    },
    select: { occurrence_id: true },
  });

  return new Set(bookmarks.map((b) => b.occurrence_id));
}
