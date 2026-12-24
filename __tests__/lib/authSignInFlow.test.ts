// @vitest-environment node

import { generateKeyPairSync, randomUUID, sign } from "node:crypto";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { db } from "@/lib/db";
import {
  createNotice,
  createOccurrence,
  createProject,
} from "../factories/prismaFactories";

// The real Better Auth handler and database, with only the providers stubbed.

const ORIGIN = "http://localhost:3000";

type Reply = Response | (() => Response | Promise<Response>);

const emails: string[] = [];
let replies: Record<string, Reply>;
let requested: string[];

function newEmail(domain = "example.com") {
  const email = `flow-${randomUUID()}@${domain}`;
  emails.push(email);
  return email;
}

function configure(env: Record<string, string>) {
  for (const [key, value] of Object.entries(env)) vi.stubEnv(key, value);
}

async function auth() {
  const { getAuth } = await import("@/lib/auth");
  return getAuth();
}

async function startSignIn(provider: string) {
  const response = await (await auth()).handler(
    new Request(`${ORIGIN}/api/auth/sign-in/social`, {
      method: "POST",
      headers: { "content-type": "application/json", origin: ORIGIN },
      body: JSON.stringify({ provider, callbackURL: "/projects" }),
    }),
  );
  const body = (await response.json()) as { url: string };
  return {
    url: new URL(body.url),
    cookie: response.headers
      .getSetCookie()
      .map((value) => value.split(";")[0])
      .join("; "),
  };
}

async function signIn(provider: string, query: Record<string, string> = {}) {
  const { url, cookie } = await startSignIn(provider);
  const callback = new URL(`${ORIGIN}/api/auth/callback/${provider}`);
  callback.search = new URLSearchParams({
    ...(query.error ? {} : { code: "code" }),
    state: url.searchParams.get("state") ?? "",
    ...query,
  }).toString();
  const response = await (await auth()).handler(
    new Request(callback, { headers: { cookie } }),
  );
  const location = response.headers.get("location");
  return {
    status: response.status,
    path: location ? new URL(location, ORIGIN).pathname : null,
    error: location
      ? new URL(location, ORIGIN).searchParams.get("error")
      : null,
    session: response.headers
      .getSetCookie()
      .some((value) => /session_token=[^;]/.test(value)),
  };
}

const SIGNED_IN = {
  status: 302,
  path: "/projects",
  error: null,
  session: true,
};

function rejected(error: string) {
  return { status: 302, path: "/signin", error, session: false };
}

function findUser(email: string) {
  return db.user.findUnique({ where: { email }, include: { accounts: true } });
}

function unsignedJwt(claims: object) {
  const encode = (value: object) =>
    Buffer.from(JSON.stringify(value)).toString("base64url");
  return `${encode({ alg: "none" })}.${encode(claims)}.x`;
}

const token = (extra = {}) =>
  Response.json({ access_token: "token", token_type: "bearer", ...extra });

function stubGitlab(email: string, groups: Reply, host = "https://gitlab.com") {
  const id = Math.floor(Math.random() * 1e12);
  Object.assign(replies, {
    [`${host}/oauth/token`]: () => token(),
    [`${host}/api/v4/user`]: () =>
      Response.json({ id, name: "Ann", email, state: "active", locked: false }),
    [`${host}/api/v4/groups?min_access_level=10&per_page=100`]: groups,
  });
}

function configureGitlab(env: Record<string, string> = {}) {
  configure({
    AIRBROKE_GITLAB_ID: "id",
    AIRBROKE_GITLAB_SECRET: "secret",
    AIRBROKE_GITLAB_GROUPS: "team",
    ...env,
  });
}

function stubGithub(email: string, orgs: Reply) {
  const id = Math.floor(Math.random() * 1e12);
  Object.assign(replies, {
    "https://github.com/login/oauth/access_token": () => token(),
    "https://api.github.com/user": () =>
      Response.json({ id, login: "ann", name: "Ann", email }),
    "https://api.github.com/user/emails": () =>
      Response.json([{ email, primary: true, verified: true }]),
    "https://api.github.com/user/orgs?per_page=100": orgs,
  });
}

function configureGithub(orgs: string) {
  configure({
    AIRBROKE_GITHUB_ID: "id",
    AIRBROKE_GITHUB_SECRET: "secret",
    AIRBROKE_GITHUB_ORGS: orgs,
  });
}

function stubBitbucket(
  email: string,
  user = { uuid: `{${randomUUID()}}`, account_id: randomUUID() },
) {
  configure({ AIRBROKE_BITBUCKET_ID: "id", AIRBROKE_BITBUCKET_SECRET: "s" });
  Object.assign(replies, {
    "https://bitbucket.org/site/oauth2/access_token": () => token(),
    "https://api.bitbucket.org/2.0/user": () =>
      Response.json({ ...user, display_name: "Ann" }),
    "https://api.bitbucket.org/2.0/user/emails": () =>
      Response.json({
        values: [{ email, is_primary: true, is_confirmed: true }],
      }),
  });
  return user;
}

const workspaces = (slugs: string[], next?: string) => () =>
  Response.json({
    values: slugs.map((slug) => ({ workspace: { slug } })),
    next,
  });

beforeEach(() => {
  vi.resetModules();
  // One database client for the whole file; only the auth modules are reloaded.
  vi.doMock("@/lib/db", () => ({ db }));
  for (const key of Object.keys(process.env)) {
    if (key.startsWith("AIRBROKE_")) vi.stubEnv(key, "");
  }
  vi.stubEnv("BETTER_AUTH_URL", ORIGIN);
  vi.stubEnv(
    "BETTER_AUTH_SECRET",
    "test-secret-for-the-sign-in-flow-0123456789",
  );
  for (const level of ["error", "warn"] as const) {
    vi.spyOn(console, level).mockImplementation(() => {});
  }

  replies = {};
  requested = [];
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: RequestInfo | URL) => {
      const url = input instanceof Request ? input.url : String(input);
      requested.push(url);
      const reply = replies[url];
      if (!reply) return Response.json({ unexpected: url }, { status: 404 });
      return typeof reply === "function" ? reply() : reply.clone();
    }),
  );
});

afterEach(async () => {
  await db.user.deleteMany({ where: { email: { in: emails } } });
  emails.length = 0;
  vi.doUnmock("@/lib/db");
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("paginated membership restrictions", () => {
  it("finds a GitHub organization on the second page, whatever its case", async () => {
    configureGithub("IcoreTech");
    const email = newEmail();
    const next = "https://api.github.com/user/orgs?per_page=100&page=2";
    stubGithub(email, () =>
      Response.json([{ login: "other" }], {
        headers: { link: `<${next}>; rel="next", <${next}>; rel="last"` },
      }),
    );
    replies[next] = () => Response.json([{ login: "icoretech" }]);

    expect(await signIn("github")).toEqual(SIGNED_IN);
    // The session step of a first sign-in does not repeat the check.
    expect(requested.filter((url) => url === next)).toHaveLength(1);
  });

  it("rejects GitHub users after the last page", async () => {
    configureGithub("icoretech");
    const email = newEmail();
    const next = "https://api.github.com/user/orgs?per_page=100&page=2";
    stubGithub(email, () =>
      Response.json([{ login: "other" }], {
        headers: { link: `<${next}>; rel="next"` },
      }),
    );
    replies[next] = () => Response.json([{ login: "icoretech-fans" }]);

    expect(await signIn("github")).toEqual(rejected("access_restricted"));
    expect(await findUser(email)).toBeNull();
  });

  it("checks the restriction again when a known user returns", async () => {
    configureGithub("icoretech");
    const email = newEmail();
    stubGithub(email, () => Response.json([{ login: "icoretech" }]));
    expect(await signIn("github")).toEqual(SIGNED_IN);

    replies["https://api.github.com/user/orgs?per_page=100"] = () =>
      Response.json([]);

    expect(await signIn("github")).toEqual(rejected("access_restricted"));
    expect((await findUser(email))?.accounts).toHaveLength(1);
  });

  it("finds a GitLab group on the second page", async () => {
    configureGitlab({ AIRBROKE_GITLAB_GROUPS: "Corp/Team" });
    const email = newEmail();
    stubGitlab(email, () =>
      Response.json([{ full_path: "other" }], {
        headers: { "x-next-page": "2" },
      }),
    );
    replies[
      "https://gitlab.com/api/v4/groups?min_access_level=10&per_page=100&page=2"
    ] = () =>
      Response.json([{ full_path: "corp/team" }], {
        headers: { "x-next-page": "" },
      });

    expect(await signIn("gitlab")).toEqual(SIGNED_IN);
  });

  it("stops after a bounded number of pages and rejects", async () => {
    configureGitlab();
    const email = newEmail();
    stubGitlab(email, Response.json([]));
    vi.mocked(fetch).mockImplementation(async (input) => {
      const url = String(input);
      requested.push(url);
      if (url.includes("/groups")) {
        return Response.json([], { headers: { "x-next-page": "2" } });
      }
      return (replies[url] as () => Response)();
    });

    expect(await signIn("gitlab")).toEqual(rejected("access_check_failed"));
    expect(requested.filter((url) => url.includes("/groups"))).toHaveLength(10);
    expect(await findUser(email)).toBeNull();
  });
});

describe("Bitbucket workspace restriction", () => {
  const firstPage = "https://api.bitbucket.org/2.0/user/workspaces?pagelen=100";

  it("accepts an allowed workspace on the second page", async () => {
    stubBitbucket(newEmail());
    configure({ AIRBROKE_BITBUCKET_WORKSPACES: "team" });
    const next = `${firstPage}&page=2`;
    replies[firstPage] = workspaces(["other"], next);
    replies[next] = workspaces(["team"]);

    expect(await signIn("bitbucket")).toEqual(SIGNED_IN);
  });

  it("rejects other workspaces", async () => {
    const email = newEmail();
    stubBitbucket(email);
    configure({ AIRBROKE_BITBUCKET_WORKSPACES: "team" });
    replies[firstPage] = workspaces(["other"]);

    expect(await signIn("bitbucket")).toEqual(rejected("access_restricted"));
    expect(await findUser(email)).toBeNull();
  });

  it("does not send the token to another host", async () => {
    stubBitbucket(newEmail());
    configure({ AIRBROKE_BITBUCKET_WORKSPACES: "team" });
    replies[firstPage] = workspaces([], "https://evil.example/next");
    replies["https://evil.example/next"] = workspaces(["team"]);

    expect(await signIn("bitbucket")).toEqual(rejected("access_check_failed"));
    expect(requested).not.toContain("https://evil.example/next");
  });
});

describe("Salesforce organization restriction", () => {
  it.each([
    ["00D000000000001AAA", SIGNED_IN],
    ["00D000000000001", SIGNED_IN],
    ["00D000000000002AAA", rejected("access_restricted")],
  ])("with %s configured", async (configured, expected) => {
    configure({
      AIRBROKE_SALESFORCE_ID: "id",
      AIRBROKE_SALESFORCE_SECRET: "secret",
      AIRBROKE_SALESFORCE_ORGS: configured,
    });
    replies["https://login.salesforce.com/services/oauth2/token"] = () =>
      token();
    const profile = {
      user_id: randomUUID(),
      organization_id: "00D000000000001AAA",
      name: "Ann",
      email: newEmail(),
      email_verified: true,
    };
    replies["https://login.salesforce.com/services/oauth2/userinfo"] = () =>
      Response.json(profile);

    expect(await signIn("salesforce")).toEqual(expected);
  });
});

describe("Microsoft Entra ID tenant restriction", () => {
  const { privateKey, publicKey } = generateKeyPairSync("rsa", {
    modulusLength: 2048,
  });

  function signedIdToken(claims: object) {
    const now = Math.floor(Date.now() / 1000);
    const encode = (value: object) =>
      Buffer.from(JSON.stringify(value)).toString("base64url");
    const input = `${encode({ alg: "RS256", kid: "k" })}.${encode({
      aud: "client",
      iat: now,
      exp: now + 600,
      ...claims,
    })}`;
    return `${input}.${sign("sha256", Buffer.from(input), privateKey).toString("base64url")}`;
  }

  async function signInWithIdToken(tid: string, email: string) {
    replies["https://login.microsoftonline.com/common/discovery/v2.0/keys"] =
      () =>
        Response.json({
          keys: [
            { ...publicKey.export({ format: "jwk" }), kid: "k", alg: "RS256" },
          ],
        });
    return (await auth()).handler(
      new Request(`${ORIGIN}/api/auth/sign-in/social`, {
        method: "POST",
        headers: { "content-type": "application/json", origin: ORIGIN },
        body: JSON.stringify({
          provider: "microsoft",
          idToken: {
            token: signedIdToken({
              tid,
              iss: `https://login.microsoftonline.com/${tid}/v2.0`,
              oid: randomUUID(),
              sub: randomUUID(),
              name: "Ann",
              email,
            }),
          },
        }),
      }),
    );
  }

  beforeEach(() =>
    configure({
      AIRBROKE_MICROSOFT_ENTRA_ID_CLIENT_ID: "client",
      AIRBROKE_MICROSOFT_ENTRA_ID_CLIENT_SECRET: "secret",
      AIRBROKE_MICROSOFT_ENTRA_ID_TENANTS: "allowed-tenant",
    }),
  );

  it("rejects an ID token from another tenant without an access token", async () => {
    const email = newEmail();

    const response = await signInWithIdToken("evil-tenant", email);

    expect(response.status).toBe(403);
    expect(await response.json()).toMatchObject({ code: "access_restricted" });
    expect(await findUser(email)).toBeNull();
  });

  it("accepts an ID token from an allowed tenant without an access token", async () => {
    const email = newEmail();

    const response = await signInWithIdToken("allowed-tenant", email);

    expect(response.status).toBe(200);
    expect((await findUser(email))?.accounts).toHaveLength(1);
  });

  it("never reads the tenant from an access token", async () => {
    const { internalAdapter } = await (await auth()).$context;
    const user = await db.user.create({
      data: { email: newEmail(), name: "Ann" },
    });

    await expect(
      internalAdapter.createAccount({
        userId: user.id,
        providerId: "microsoft",
        accountId: randomUUID(),
        accessToken: unsignedJwt({ tid: "allowed-tenant" }),
      }),
    ).rejects.toMatchObject({ body: { code: "access_check_failed" } });
  });
});

describe("restrictions that cannot be evaluated", () => {
  it.each([
    ["atlassian", "AIRBROKE_ATLASSIAN_SITES"],
    ["bitbucket", "AIRBROKE_BITBUCKET_WORKSPACES"],
    ["github", "AIRBROKE_GITHUB_ORGS"],
    ["gitlab", "AIRBROKE_GITLAB_GROUPS"],
    ["microsoft", "AIRBROKE_MICROSOFT_ENTRA_ID_TENANTS"],
    ["salesforce", "AIRBROKE_SALESFORCE_ORGS"],
    ["slack", "AIRBROKE_SLACK_WORKSPACES"],
  ])("rejects a %s account without a token", async (providerId, envKey) => {
    configure({ [envKey]: "allowed" });
    const { internalAdapter } = await (await auth()).$context;
    const user = await db.user.create({
      data: { email: newEmail(), name: "Ann" },
    });

    await expect(
      internalAdapter.createAccount({
        userId: user.id,
        providerId,
        accountId: randomUUID(),
      }),
    ).rejects.toMatchObject({ body: { code: "access_check_failed" } });
  });

  it("rejects a session for a user without an account", async () => {
    const { internalAdapter } = await (await auth()).$context;
    const user = await db.user.create({
      data: { email: newEmail(), name: "Ann" },
    });

    await expect(internalAdapter.createSession(user.id)).rejects.toMatchObject({
      body: { code: "access_check_failed" },
    });
  });
});

describe("rejected first sign-ins", () => {
  it("leaves no user behind, so a retry works", async () => {
    configureGitlab();
    const email = newEmail();
    stubGitlab(email, () => new Response("bad gateway", { status: 502 }));

    expect(await signIn("gitlab")).toEqual(rejected("access_check_failed"));
    expect(await findUser(email)).toBeNull();

    replies[
      "https://gitlab.com/api/v4/groups?min_access_level=10&per_page=100"
    ] = () => Response.json([{ full_path: "team" }]);

    expect(await signIn("gitlab")).toEqual(SIGNED_IN);
    expect((await findUser(email))?.accounts).toHaveLength(1);
  });

  it("signs in a user left without an account by an earlier version", async () => {
    configureGitlab();
    const email = newEmail();
    await db.user.create({ data: { email, name: "Ann" } });
    stubGitlab(email, () => Response.json([{ full_path: "team" }]));

    expect(await signIn("gitlab")).toEqual(SIGNED_IN);
  });

  it("keeps an existing user whose additional provider is rejected", async () => {
    configureGithub("icoretech");
    const email = newEmail();
    const user = await db.user.create({
      data: {
        email,
        name: "Ann",
        emailVerified: true,
        accounts: { create: { providerId: "google", accountId: randomUUID() } },
      },
    });
    stubGithub(email, () => Response.json([]));

    expect(await signIn("github")).toEqual(rejected("access_restricted"));
    expect(await findUser(email)).toMatchObject({
      id: user.id,
      accounts: [{ providerId: "google" }],
    });
  });

  it("never deletes a user who owns a session, a bookmark or a remark", async () => {
    const { deleteEmptyUser } = await import("@/lib/auth/accountLookup");
    const project = await createProject();
    try {
      const notice = await createNotice(project.id);
      const occurrence = await createOccurrence(notice.id);
      const owned = [
        {
          sessions: { create: { token: randomUUID(), expiresAt: new Date() } },
        },
        { bookmarks: { create: { occurrence_id: occurrence.id } } },
        { remarks: { create: { notice_id: notice.id, body: "Remark" } } },
      ];

      for (const data of owned) {
        const email = newEmail();
        const user = await db.user.create({
          data: { email, name: "Ann", ...data },
        });
        await deleteEmptyUser({ id: user.id });
        await deleteEmptyUser({ email });
        expect(await findUser(email)).not.toBeNull();
      }
    } finally {
      await db.project.delete({ where: { id: project.id } });
    }
  });
});

describe("email domain restriction on a first Google sign-in", () => {
  function stubGoogle(email: string, email_verified = true) {
    configure({
      AIRBROKE_GOOGLE_ID: "id",
      AIRBROKE_GOOGLE_SECRET: "secret",
      AIRBROKE_GOOGLE_DOMAINS: "Example.com",
    });
    const id_token = unsignedJwt({
      sub: randomUUID(),
      email,
      email_verified,
      name: "Ann",
    });
    replies["https://oauth2.googleapis.com/token"] = () => token({ id_token });
  }

  it("accepts a verified member", async () => {
    stubGoogle(newEmail());
    expect(await signIn("google")).toEqual(SIGNED_IN);
  });

  it("rejects another domain without leaving a user", async () => {
    const email = newEmail("evil.example");
    stubGoogle(email);
    expect(await signIn("google")).toEqual(rejected("access_restricted"));
    expect(await findUser(email)).toBeNull();
  });

  it("rejects an unverified member without leaving a user", async () => {
    const email = newEmail();
    stubGoogle(email, false);
    expect(await signIn("google")).toEqual(rejected("email_not_verified"));
    expect(await findUser(email)).toBeNull();
  });
});

describe("GitLab instance", () => {
  it("sends the whole flow to AIRBROKE_GITLAB_URL", async () => {
    configureGitlab({ AIRBROKE_GITLAB_URL: "https://gitlab.corp.test/" });
    stubGitlab(
      newEmail(),
      () => Response.json([{ full_path: "team" }]),
      "https://gitlab.corp.test",
    );

    const { url } = await startSignIn("gitlab");
    expect(url.origin + url.pathname).toBe(
      "https://gitlab.corp.test/oauth/authorize",
    );
    expect(await signIn("gitlab")).toEqual(SIGNED_IN);
    expect(new Set(requested.map((value) => new URL(value).host))).toEqual(
      new Set(["gitlab.corp.test"]),
    );
  });

  describe("with an account that has the same user ID", () => {
    const GITLAB_USER = "https://gitlab.corp.test/api/v4/user";

    async function storeAccount(email: string, issuer?: string) {
      const id = Math.floor(Math.random() * 1e12);
      const user = await db.user.create({
        data: {
          email,
          name: "Ann",
          accounts: {
            create: {
              providerId: "gitlab",
              accountId: String(id),
              ...(issuer && { issuer }),
            },
          },
        },
      });
      return { id, user };
    }

    function signInAs(id: number, email: string) {
      configureGitlab({ AIRBROKE_GITLAB_URL: "https://gitlab.corp.test" });
      stubGitlab(
        email,
        () => Response.json([{ full_path: "team" }]),
        "https://gitlab.corp.test",
      );
      replies[GITLAB_USER] = () =>
        Response.json({ id, name: "Ann", email, state: "active" });
      return signIn("gitlab");
    }

    it.each([undefined, "https://gitlab.com", "local:oauth:gitlab"])(
      "refuses someone else's account stored with issuer %s",
      async (issuer) => {
        const { id, user } = await storeAccount(newEmail(), issuer);

        expect(await signInAs(id, newEmail())).toEqual(
          rejected("account_conflict"),
        );
        expect(await db.session.count({ where: { userId: user.id } })).toBe(0);
      },
    );

    it("records the issuer at the first sign-in and follows an email change", async () => {
      const email = newEmail();
      const id = Math.floor(Math.random() * 1e12);

      expect(await signInAs(id, email)).toEqual(SIGNED_IN);
      const user = await findUser(email);
      expect(user?.accounts[0].issuer).toBe("https://gitlab.corp.test");
      expect(await signInAs(id, newEmail())).toEqual(SIGNED_IN);
      expect(await db.session.count({ where: { userId: user?.id } })).toBe(2);
    });

    it("refuses a self-hosted account after moving back to gitlab.com", async () => {
      const email = newEmail();
      const id = Math.floor(Math.random() * 1e12);
      expect(await signInAs(id, email)).toEqual(SIGNED_IN);
      const user = await findUser(email);

      vi.stubEnv("AIRBROKE_GITLAB_URL", "");
      vi.resetModules();
      stubGitlab(newEmail(), () => Response.json([{ full_path: "team" }]));
      const stranger = newEmail();
      replies["https://gitlab.com/api/v4/user"] = () =>
        Response.json({ id, name: "Eve", email: stranger, state: "active" });

      expect(await signIn("gitlab")).toEqual(rejected("account_conflict"));
      expect(await db.session.count({ where: { userId: user?.id } })).toBe(1);
    });

    it.each([undefined, "local:oauth:gitlab"])(
      "keeps older gitlab.com accounts with issuer %s whose email changed",
      async (issuer) => {
        const { id, user } = await storeAccount(newEmail(), issuer);
        configureGitlab();
        stubGitlab(newEmail(), () => Response.json([{ full_path: "team" }]));
        const email = newEmail();
        replies["https://gitlab.com/api/v4/user"] = () =>
          Response.json({ id, name: "Ann", email, state: "active" });

        expect(await signIn("gitlab")).toEqual(SIGNED_IN);
        expect(await db.session.count({ where: { userId: user.id } })).toBe(1);
      },
    );

    it("confirms the account by email and then follows an email change", async () => {
      const email = newEmail();
      const { id, user } = await storeAccount(email);

      expect(await signInAs(id, email)).toEqual(SIGNED_IN);
      expect(await signInAs(id, newEmail())).toEqual(SIGNED_IN);
      expect(await db.session.count({ where: { userId: user.id } })).toBe(2);
    });
  });

  it("uses gitlab.com by default", async () => {
    configureGitlab();
    expect((await startSignIn("gitlab")).url.origin).toBe("https://gitlab.com");
  });
});

describe("failed sign-ins return to the sign-in page", () => {
  it("when the user cancels at the provider", async () => {
    configureGitlab();
    expect(await signIn("gitlab", { error: "access_denied" })).toEqual(
      rejected("access_denied"),
    );
  });

  it("when the check times out, for new and returning users", async () => {
    configureGitlab();
    const email = newEmail();
    const groups = () => Response.json([{ full_path: "team" }]);
    const timeout = () =>
      Promise.reject(new DOMException("timed out", "TimeoutError"));
    stubGitlab(email, timeout);
    const groupsUrl =
      "https://gitlab.com/api/v4/groups?min_access_level=10&per_page=100";

    expect(await signIn("gitlab")).toEqual(rejected("access_check_failed"));

    replies[groupsUrl] = groups;
    expect(await signIn("gitlab")).toEqual(SIGNED_IN);

    replies[groupsUrl] = timeout;
    expect(await signIn("gitlab")).toEqual(rejected("access_check_failed"));
  });
});

describe("generic OIDC providers", () => {
  const ISSUER = "https://idp.example.com";

  function configureOidc(prefix: string, claims: Record<string, unknown>) {
    configure({
      [`AIRBROKE_${prefix}_ISSUER`]: ISSUER,
      [prefix === "MICROSOFT_ENTRA_ID"
        ? "AIRBROKE_MICROSOFT_ENTRA_ID_CLIENT_ID"
        : `AIRBROKE_${prefix}_ID`]: "id",
      [prefix === "MICROSOFT_ENTRA_ID"
        ? "AIRBROKE_MICROSOFT_ENTRA_ID_CLIENT_SECRET"
        : `AIRBROKE_${prefix}_SECRET`]: "secret",
    });
    Object.assign(replies, {
      [`${ISSUER}/.well-known/openid-configuration`]: () =>
        Response.json({
          issuer: ISSUER,
          authorization_endpoint: `${ISSUER}/authorize`,
          token_endpoint: `${ISSUER}/token`,
          userinfo_endpoint: `${ISSUER}/userinfo`,
          id_token_signing_alg_values_supported: ["RS256"],
        }),
      [`${ISSUER}/token`]: () => token(),
      [`${ISSUER}/userinfo`]: () =>
        Response.json({ sub: randomUUID(), ...claims }),
    });
  }

  it.each([
    ["auth0", "AUTH0"],
    ["authentik", "AUTHENTIK"],
    ["cognito", "COGNITO"],
    ["fusionauth", "FUSIONAUTH"],
    ["keycloak", "KEYCLOAK"],
    ["microsoft", "MICROSOFT_ENTRA_ID"],
    ["okta", "OKTA"],
  ])("asks %s for the email and profile claims", async (provider, prefix) => {
    configureOidc(prefix, {});

    const { url } = await startSignIn(provider);

    expect(url.searchParams.get("scope")?.split(" ").sort()).toEqual([
      "email",
      "openid",
      "profile",
    ]);
  });

  it.each([
    [{ name: "Ann Example", preferred_username: "ann" }, "Ann Example"],
    [{ given_name: "Ann", preferred_username: "ann" }, "ann"],
    [{ given_name: "Ann", family_name: "Example" }, "Ann Example"],
  ])("names a user from %j", async (claims, expected) => {
    const email = newEmail();
    configureOidc("OKTA", { email, ...claims });

    expect(await signIn("okta")).toEqual(SIGNED_IN);
    expect((await findUser(email))?.name).toBe(expected);
  });

  it("falls back to the email when the provider sends no name", async () => {
    const email = newEmail();
    configureOidc("COGNITO", { email });

    expect(await signIn("cognito")).toEqual(SIGNED_IN);
    expect((await findUser(email))?.name).toBe(email);
  });

  it("names a SAML user from the first and last name", async () => {
    const email = newEmail();
    configure({
      AIRBROKE_BOXYHQ_SAML_ID: "id",
      AIRBROKE_BOXYHQ_SAML_SECRET: "secret",
      AIRBROKE_BOXYHQ_SAML_ISSUER: ISSUER,
    });
    replies[`${ISSUER}/api/oauth/token`] = () => token();
    replies[`${ISSUER}/api/oauth/userinfo`] = () =>
      Response.json({
        id: randomUUID(),
        email,
        firstName: "Ann",
        lastName: "Example",
      });

    expect(await signIn("boxyhq-saml")).toEqual(SIGNED_IN);
    expect((await findUser(email))?.name).toBe("Ann Example");
  });
});

describe("SAML email domain restriction", () => {
  // BoxyHQ's userinfo has no email_verified claim.
  function configureSaml(email: string, requested?: object) {
    const issuer = "https://saml.example.com";
    configure({
      AIRBROKE_BOXYHQ_SAML_ID: "id",
      AIRBROKE_BOXYHQ_SAML_SECRET: "secret",
      AIRBROKE_BOXYHQ_SAML_ISSUER: issuer,
      AIRBROKE_BOXYHQ_SAML_DOMAINS: "example.com",
    });
    Object.assign(replies, {
      [`${issuer}/api/oauth/token`]: () => token(),
      [`${issuer}/api/oauth/userinfo`]: () =>
        Response.json({ id: randomUUID(), email, firstName: "Ann", requested }),
    });
  }

  function configureTenant(requested?: object) {
    const email = newEmail();
    configureSaml(email, requested);
    configure({
      AIRBROKE_BOXYHQ_SAML_TENANT: "corp",
      AIRBROKE_BOXYHQ_SAML_PRODUCT: "airbroke",
    });
    return email;
  }

  it("accepts the configured tenant", async () => {
    const email = configureTenant({ tenant: "corp", product: "airbroke" });
    expect(await signIn("boxyhq-saml")).toEqual(SIGNED_IN);
    expect((await findUser(email))?.name).toBe("Ann");
  });

  // The visitor can change the tenant in the authorization URL.
  it.each([
    [{ tenant: "evil", product: "airbroke" }],
    [{ tenant: "corp", product: "other" }],
    [undefined],
  ])("rejects an answer for %j", async (requested) => {
    const email = configureTenant(requested);
    expect(await signIn("boxyhq-saml")).toEqual(
      rejected("unable_to_get_user_info"),
    );
    expect(await findUser(email)).toBeNull();
  });

  it("accepts a member of an allowed domain", async () => {
    configureSaml(newEmail());
    expect(await signIn("boxyhq-saml")).toEqual(SIGNED_IN);
  });

  it("rejects another domain without leaving a user", async () => {
    const email = newEmail("evil.example");
    configureSaml(email);
    expect(await signIn("boxyhq-saml")).toEqual(rejected("access_restricted"));
    expect(await findUser(email)).toBeNull();
  });
});

describe("accounts stored under a legacy identifier", () => {
  function legacyUser(email: string, providerId: string, accountId: string) {
    return db.user.create({
      data: {
        email,
        name: "Ann",
        accounts: { create: { providerId, accountId } },
      },
    });
  }

  it("signs in a Bitbucket user known by Atlassian account ID", async () => {
    const email = newEmail();
    const profile = stubBitbucket(email);
    const user = await legacyUser(email, "bitbucket", profile.account_id);

    expect(await signIn("bitbucket")).toEqual(SIGNED_IN);
    expect(await findUser(email)).toMatchObject({
      id: user.id,
      accounts: [{ providerId: "bitbucket", accountId: profile.uuid }],
    });
  });

  it("leaves other Bitbucket accounts alone", async () => {
    const victimEmail = newEmail();
    const legacyId = randomUUID();
    await legacyUser(victimEmail, "bitbucket", legacyId);
    const email = newEmail();
    stubBitbucket(email);

    expect(await signIn("bitbucket")).toEqual(SIGNED_IN);
    expect(await findUser(victimEmail)).toMatchObject({
      accounts: [{ accountId: legacyId }],
    });
  });

  it("maps nothing when Bitbucket refuses the profile request", async () => {
    const email = newEmail();
    const profile = stubBitbucket(email);
    await legacyUser(email, "bitbucket", profile.account_id);
    replies["https://api.bitbucket.org/2.0/user"] = () =>
      Response.json(profile, { status: 401 });

    expect(await signIn("bitbucket")).toEqual(
      rejected("unable_to_get_user_info"),
    );
    expect(await findUser(email)).toMatchObject({
      accounts: [{ accountId: profile.account_id }],
    });
  });

  it("signs in a Microsoft user known by the sub claim", async () => {
    configure({
      AIRBROKE_MICROSOFT_ENTRA_ID_CLIENT_ID: "client",
      AIRBROKE_MICROSOFT_ENTRA_ID_CLIENT_SECRET: "secret",
    });
    const email = newEmail();
    const claims = { sub: randomUUID(), oid: randomUUID(), name: "Ann", email };
    replies["https://login.microsoftonline.com/common/oauth2/v2.0/token"] =
      () => token({ id_token: unsignedJwt(claims) });
    const user = await legacyUser(email, "microsoft", claims.sub);

    expect(await signIn("microsoft")).toEqual(SIGNED_IN);
    expect(await findUser(email)).toMatchObject({
      id: user.id,
      accounts: [{ accountId: claims.oid }],
    });
  });
});
