// @vitest-environment node
import { expect, it, vi } from "vitest";

const { chartMock, dbMock } = vi.hoisted(() => ({
  chartMock: vi.fn(),
  // Any direct query would fail, because no model exists on this client.
  dbMock: {},
}));

vi.mock("@/lib/db", () => ({ db: dbMock }));
vi.mock("@/lib/queries/projectChartOccurrences", () => ({
  cachedProjectChartOccurrencesData: chartMock,
}));

import { getHourlyOccurrenceRateForLast14Days } from "@/lib/queries/occurrences";

it("derives the hourly rate from the cached chart data without a query", async () => {
  chartMock.mockResolvedValue(
    Array.from({ length: 336 }, (_, date) => ({
      date,
      count: date % 2 ? 5 : 2,
    })),
  );

  await expect(getHourlyOccurrenceRateForLast14Days("project-1")).resolves.toBe(
    4,
  );
  expect(chartMock).toHaveBeenCalledExactlyOnceWith("project-1");
});
