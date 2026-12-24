// @vitest-environment node

import { beforeEach, describe, expect, it, vi } from "vitest";

const connectionMock = vi.hoisted(() => vi.fn());
const getSerializedProvidersMock = vi.hoisted(() => vi.fn(() => []));
const cookiesMock = vi.hoisted(() =>
  vi.fn(() => ({
    get: vi.fn(),
  })),
);

vi.mock("next/server", () => ({
  connection: connectionMock,
}));

const headersMock = vi.hoisted(() => vi.fn(async () => new Headers()));
const getSessionMock = vi.hoisted(() => vi.fn());
const redirectMock = vi.hoisted(() =>
  vi.fn((url: string) => {
    throw new Error(`NEXT_REDIRECT:${url}`);
  }),
);

vi.mock("next/headers", () => ({
  cookies: cookiesMock,
  headers: headersMock,
}));

vi.mock("next/navigation", () => ({ redirect: redirectMock }));

vi.mock("@/lib/auth", () => ({
  getAuth: () => ({ api: { getSession: getSessionMock } }),
}));

vi.mock("@/lib/auth/providers", () => ({
  getSerializedProviders: getSerializedProvidersMock,
}));

async function renderSignIn(
  searchParams: Record<string, string | string[]> = {},
) {
  const pageModule = await import("@/app/signin/page");
  return pageModule.default({
    params: Promise.resolve({}),
    searchParams: Promise.resolve(searchParams),
  });
}

describe("signin page session handling", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    cookiesMock.mockReturnValue({ get: vi.fn() });
    headersMock.mockResolvedValue(
      new Headers({ cookie: "better-auth.session_token=token" }),
    );
  });

  it("renders for a stale session cookie instead of redirecting", async () => {
    getSessionMock.mockResolvedValue(null);

    const page = await renderSignIn();

    expect(page.props.callbackUrl).toBe("/projects");
    expect(redirectMock).not.toHaveBeenCalled();
  });

  it("sends a signed-in user to the requested page", async () => {
    getSessionMock.mockResolvedValue({ user: { id: "u1" } });

    await expect(
      renderSignIn({ callbackUrl: "/notices/n1?status=all" }),
    ).rejects.toThrow("NEXT_REDIRECT:/notices/n1?status=all");
  });

  it("does not touch the auth runtime without a session cookie", async () => {
    headersMock.mockResolvedValue(new Headers());

    await renderSignIn();

    expect(getSessionMock).not.toHaveBeenCalled();
  });

  it.each([
    ["/notices/n1", "/notices/n1"],
    [["/occurrences/o1", "/bookmarks"], "/occurrences/o1"],
    ["https://evil.example/projects", "/projects"],
    ["//evil.example", "/projects"],
  ])("reads callbackUrl %j as %s", async (value, expected) => {
    getSessionMock.mockResolvedValue(null);

    const page = await renderSignIn({ callbackUrl: value });

    expect(page.props.callbackUrl).toBe(expected);
  });
});

describe("signin page runtime behavior", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    headersMock.mockResolvedValue(new Headers());
  });

  it("waits for a request before reading provider envs", async () => {
    const pageModule = await import("@/app/signin/page");
    await pageModule.default({
      params: Promise.resolve({}),
      searchParams: Promise.resolve({}),
    });

    expect(connectionMock).toHaveBeenCalledTimes(1);
    expect(getSerializedProvidersMock).toHaveBeenCalledTimes(1);
    expect(cookiesMock).toHaveBeenCalledTimes(1);
  });

  it.each([
    ["/favicon.ico", "/projects"],
    ["/manifest.webmanifest", "/projects"],
    [
      "/occurrences/abc?tab=session&q=foo%20bar",
      "/occurrences/abc?tab=session&q=foo%20bar",
    ],
    ["/", "/"],
  ])(
    "passes a safe destination to OAuth when the return cookie is %s",
    async (value, expected) => {
      // Given the return cookie from an earlier unauthenticated request.
      cookiesMock.mockReturnValue({ get: vi.fn(() => ({ value })) });
      const pageModule = await import("@/app/signin/page");

      // When the sign-in page builds its OAuth client props.
      const page = await pageModule.default({
        params: Promise.resolve({}),
        searchParams: Promise.resolve({}),
      });

      // Then stale asset cookies are repaired and real page links are retained.
      expect(page.props.callbackUrl).toBe(expected);
    },
  );
});

describe("signin page errors", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    cookiesMock.mockReturnValue({ get: vi.fn() });
    headersMock.mockResolvedValue(new Headers());
  });

  it("explains a known error code", async () => {
    const page = await renderSignIn({ error: "access_restricted" });

    expect(page.props.errorMessage).toContain("not allowed to sign in here");
  });

  it.each(["constructor", "<b>call 555-0100</b>"])(
    "shows a generic message for the unknown code %s",
    async (error) => {
      const page = await renderSignIn({ error });

      expect(page.props.errorMessage).toBe("An error occurred during sign-in.");
    },
  );

  it("never passes on the description from the URL", async () => {
    const page = await renderSignIn({
      error: "access_denied",
      error_description: "call 555-0100",
    });

    expect(JSON.stringify(page.props)).not.toContain("555-0100");
  });

  it("shows no error without a code", async () => {
    const page = await renderSignIn();

    expect(page.props.errorMessage).toBeNull();
  });
});
