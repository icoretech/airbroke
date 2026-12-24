// @vitest-environment node
import { afterEach, describe, expect, it } from "vitest";
import { db } from "@/lib/db";
import { getOccurrenceBookmarks } from "@/lib/queries/occurrenceBookmarks";
import {
  createNotice,
  createOccurrence,
  createProject,
  createUser,
} from "../factories/prismaFactories";

const projectIds: string[] = [];
const userIds: string[] = [];

afterEach(async () => {
  await db.project.deleteMany({ where: { id: { in: projectIds.splice(0) } } });
  await db.user.deleteMany({ where: { id: { in: userIds.splice(0) } } });
});

async function createBookmarks(
  bookmarks: { message: string; created_at: Date }[],
) {
  const [project, user] = await Promise.all([createProject(), createUser()]);
  projectIds.push(project.id);
  userIds.push(user.id);
  const notice = await createNotice(project.id, { kind: "BookmarkedError" });
  for (const { message, created_at } of bookmarks) {
    const occurrence = await createOccurrence(notice.id, { message });
    await db.occurrenceBookmark.create({
      data: { user_id: user.id, occurrence_id: occurrence.id, created_at },
    });
  }
  return user.id;
}

const day = (date: number) => new Date(Date.UTC(2026, 0, date));

describe("occurrence bookmark queries", () => {
  it("lists the newest bookmark first with only the rendered columns", async () => {
    const userId = await createBookmarks([
      { message: "second", created_at: day(2) },
      { message: "third", created_at: day(3) },
      { message: "first", created_at: day(1) },
    ]);

    const bookmarks = await getOccurrenceBookmarks(userId);

    expect(bookmarks.map((row) => row.occurrence.message)).toEqual([
      "third",
      "second",
      "first",
    ]);
    expect(Object.keys(bookmarks[0].occurrence).sort()).toEqual([
      "created_at",
      "id",
      "message",
      "notice",
      "seen_count",
      "updated_at",
    ]);
    expect(Object.keys(bookmarks[0].occurrence.notice.project).sort()).toEqual([
      "id",
      "name",
      "organization",
    ]);
  });

  it("matches underscores and backslashes literally", async () => {
    const userId = await createBookmarks([
      { message: "user_id missing", created_at: day(1) },
      { message: "userXid missing", created_at: day(2) },
      { message: "C:\\app", created_at: day(3) },
    ]);
    const search = async (searchQuery: string) =>
      (await getOccurrenceBookmarks(userId, searchQuery)).map(
        (row) => row.occurrence.message,
      );

    await expect(search("user_id")).resolves.toEqual(["user_id missing"]);
    await expect(search("c:\\")).resolves.toEqual(["C:\\app"]);
  });
});
