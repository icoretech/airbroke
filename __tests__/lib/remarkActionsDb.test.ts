// @vitest-environment node

import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { createRemark, updateRemark } from "@/lib/actions/remarkActions";
import { db } from "@/lib/db";
import {
  createNotice,
  createOccurrence,
  createProject,
  createRemark as createRemarkRow,
  createUser,
} from "../factories/prismaFactories";

const { requireUserIdMock } = vi.hoisted(() => ({
  requireUserIdMock: vi.fn(),
}));

vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("@/lib/actions/requireAuth", () => ({
  requireUserId: requireUserIdMock,
}));

describe("remark actions against PostgreSQL", () => {
  let projectId: string;
  let userId: string;
  let noticeId: string;
  let otherNoticeId: string;
  let occurrenceId: string;

  beforeAll(async () => {
    projectId = (await createProject()).id;
    userId = (await createUser()).id;
    noticeId = (await createNotice(projectId)).id;
    otherNoticeId = (await createNotice(projectId)).id;
    occurrenceId = (await createOccurrence(noticeId)).id;
    requireUserIdMock.mockResolvedValue(userId);
  });

  afterAll(async () => {
    await db.project.delete({ where: { id: projectId } });
    await db.user.delete({ where: { id: userId } });
  });

  it.each(["", " \n\t"])("rejects the blank body %j", async (body) => {
    await expect(createRemark(noticeId, body)).rejects.toThrow(
      "Remark cannot be empty",
    );
    const remark = await createRemarkRow(noticeId, userId, { body: "kept" });
    await expect(updateRemark(remark.id, body)).rejects.toThrow(
      "Remark cannot be empty",
    );

    const bodies = await db.remark.findMany({
      where: { notice_id: noticeId },
      select: { body: true },
    });
    expect(new Set(bodies.map((row) => row.body))).toEqual(new Set(["kept"]));
  });

  it("rejects an occurrence that belongs to another notice", async () => {
    await expect(
      createRemark(otherNoticeId, "misfiled", occurrenceId),
    ).rejects.toThrow("Occurrence not found");
    expect(await db.remark.count({ where: { notice_id: otherNoticeId } })).toBe(
      0,
    );
  });

  it("stores a remark on an occurrence of the notice", async () => {
    await createRemark(noticeId, "on the occurrence", occurrenceId);
    expect(
      await db.remark.count({
        where: { notice_id: noticeId, occurrence_id: occurrenceId },
      }),
    ).toBe(1);
  });
});
