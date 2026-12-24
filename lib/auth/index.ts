// lib/auth.ts
//
// Lazy Better Auth initialization — the betterAuth() instance is constructed
// on first call to getAuth(), NOT at module import time. This prevents
// "missing BETTER_AUTH_SECRET / BETTER_AUTH_URL" warnings during `next build`
// where the auth runtime is not needed.

import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { APIError } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import { genericOAuth } from "better-auth/plugins";
import {
  adoptLegacyAccountId,
  deleteEmptyUser,
  isAccountFromIssuer,
} from "@/lib/auth/accountLookup";
import { authLogger } from "@/lib/auth/logging";
import {
  buildGenericOAuthConfig,
  buildSocialProviders,
  envList,
  GITLAB_COM_URL,
  gitlabBaseUrl,
} from "@/lib/auth/providers";
import { db } from "@/lib/db";
import type { GenericOAuthConfig } from "better-auth/plugins/generic-oauth";
import type { SocialProviderConfig } from "@/lib/auth/providers";

// Re-export for call sites that need these utilities
export { envList, getSerializedProviders } from "@/lib/auth/providers";

// ---------------------------------------------------------------------------
// Access-control helpers
// ---------------------------------------------------------------------------

// Better Auth's OAuth callback redirects to the sign-in page only for errors that
// carry a code; without one the browser shows the raw JSON response.
function accessRestricted(message: string) {
  return new APIError("FORBIDDEN", { code: "access_restricted", message });
}

function accessCheckFailed(message: string) {
  return new APIError("FORBIDDEN", { code: "access_check_failed", message });
}

/** Decode a JWT payload without verification (for reading claims only). */
export function decodeJwtPayload(token: string): Record<string, unknown> {
  const parts = token.split(".");
  if (parts.length !== 3) return {};
  try {
    const segment = parts[1] ?? "";
    const payload = Buffer.from(segment, "base64url").toString("utf-8");
    return JSON.parse(payload) as Record<string, unknown>;
  } catch {
    return {};
  }
}

/** Check email domain against an allowlist. Throws APIError to reject. */
export function assertEmailDomain(
  email: string | undefined,
  emailVerified: boolean | undefined,
  allowedDomains: string[],
  providerLabel: string,
) {
  if (!emailVerified) {
    throw new APIError("FORBIDDEN", {
      code: "email_not_verified",
      message: `${providerLabel}: email not verified`,
    });
  }
  const domain = email?.includes("@")
    ? email.slice(email.lastIndexOf("@") + 1).toLowerCase()
    : undefined;
  if (
    !domain ||
    !allowedDomains.some((allowed) => allowed.toLowerCase() === domain)
  ) {
    throw accessRestricted(`${providerLabel}: email domain not allowed`);
  }
}

/** Map of provider ID → env var for email domain restrictions. */
const PROVIDER_DOMAIN_ENV: Record<string, string> = {
  google: "AIRBROKE_GOOGLE_DOMAINS",
  auth0: "AIRBROKE_AUTH0_DOMAINS",
  "boxyhq-saml": "AIRBROKE_BOXYHQ_SAML_DOMAINS",
  fusionauth: "AIRBROKE_FUSIONAUTH_DOMAINS",
};

/** Enforce email domain allowlist for a specific provider. */
export function enforceEmailDomainForProvider(
  email: string | undefined,
  emailVerified: boolean | undefined,
  providerId: string,
) {
  const envKey = PROVIDER_DOMAIN_ENV[providerId];
  if (!envKey) return;
  const allowedDomains = envList(envKey);
  if (!allowedDomains) return;
  // SAML has no verified-email claim, so there the domain alone decides. The
  // provider config makes sure that the configured tenant asserted the address.
  assertEmailDomain(
    email,
    providerId === "boxyhq-saml" || emailVerified,
    allowedDomains,
    `${providerId} domain check`,
  );
}

/** Fetch with a 5-second timeout, or within the caller's own deadline. */
export async function fetchWithTimeout(
  url: string,
  init: RequestInit,
  signal: AbortSignal = AbortSignal.timeout(5000),
): Promise<Response> {
  return fetch(url, { ...init, signal });
}

async function fetchJsonOrForbidden<T>(
  url: string,
  init: RequestInit,
  failureMessage: string,
  signal?: AbortSignal,
): Promise<{ data: T; headers: Headers }> {
  const response = await fetchWithTimeout(url, init, signal);
  if (!response.ok) throw accessCheckFailed(failureMessage);

  return { data: (await response.json()) as T, headers: response.headers };
}

const MAX_RESTRICTION_PAGES = 10;
const RESTRICTION_PAGES_TIMEOUT_MS = 10_000;

/** Search a paginated provider listing, with one deadline for all pages. */
async function someProviderPage<T>(
  firstUrl: string,
  init: RequestInit,
  failureMessage: string,
  {
    matches,
    nextUrl,
  }: {
    matches: (page: T) => boolean;
    nextUrl: (page: {
      url: URL;
      data: T;
      headers: Headers;
    }) => string | null | undefined;
  },
): Promise<boolean> {
  const signal = AbortSignal.timeout(RESTRICTION_PAGES_TIMEOUT_MS);
  let url = new URL(firstUrl);
  for (let page = 0; page < MAX_RESTRICTION_PAGES; page++) {
    const { data, headers } = await fetchJsonOrForbidden<T>(
      url.href,
      init,
      failureMessage,
      signal,
    );
    if (matches(data)) return true;

    const next = nextUrl({ url, data, headers });
    if (!next) return false;
    const target = new URL(next, url);
    // The next request carries the user's access token.
    if (target.origin !== url.origin) break;
    url = target;
  }
  throw accessCheckFailed(failureMessage);
}

function lowercaseSet(values: string[]) {
  return new Set(values.map((value) => value.toLowerCase()));
}

type ProviderTokens = {
  accessToken?: string | null;
  idToken?: string | null;
};

type ProviderRestriction = {
  label: string;
  envKey: string;
  enforce: (allowed: string[], token: string) => Promise<void>;
  /** The token `enforce` reads. Defaults to the access token. */
  token?: keyof ProviderTokens;
};

async function enforceGithubOrganizationRestriction(
  allowed: string[],
  accessToken: string,
) {
  const allowedOrgs = lowercaseSet(allowed);
  const isMember = await someProviderPage<Array<{ login: string }>>(
    "https://api.github.com/user/orgs?per_page=100",
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/vnd.github.v3+json",
        "User-Agent": "airbroke",
      },
    },
    "GitHub: failed to fetch organizations",
    {
      matches: (orgs) =>
        orgs.some((org) => allowedOrgs.has(org.login.toLowerCase())),
      nextUrl: ({ headers }) =>
        headers.get("link")?.match(/<([^>]+)>;\s*rel="next"/)?.[1],
    },
  );
  if (!isMember) throw accessRestricted("GitHub: organization not allowed");
}

async function enforceGitlabGroupRestriction(
  allowed: string[],
  accessToken: string,
) {
  const allowedGroups = lowercaseSet(allowed);
  const isMember = await someProviderPage<Array<{ full_path: string }>>(
    `${gitlabBaseUrl()}/api/v4/groups?min_access_level=10&per_page=100`,
    { headers: { Authorization: `Bearer ${accessToken}` } },
    "GitLab: failed to fetch groups",
    {
      matches: (groups) =>
        groups.some((group) =>
          allowedGroups.has(group.full_path.toLowerCase()),
        ),
      nextUrl: ({ url, headers }) => {
        const nextPage = headers.get("x-next-page");
        if (!nextPage) return null;
        const next = new URL(url);
        next.searchParams.set("page", nextPage);
        return next.href;
      },
    },
  );
  if (!isMember) throw accessRestricted("GitLab: group not allowed");
}

async function enforceBitbucketWorkspaceRestriction(
  allowed: string[],
  accessToken: string,
) {
  const allowedWorkspaces = lowercaseSet(allowed);
  const isMember = await someProviderPage<{
    values: Array<{ workspace: { slug: string } }>;
    next?: string;
  }>(
    "https://api.bitbucket.org/2.0/user/workspaces?pagelen=100",
    { headers: { Authorization: `Bearer ${accessToken}` } },
    "Bitbucket: failed to fetch workspaces",
    {
      matches: ({ values }) =>
        values.some(({ workspace }) =>
          allowedWorkspaces.has(workspace.slug.toLowerCase()),
        ),
      nextUrl: ({ data }) => data.next,
    },
  );
  if (!isMember) throw accessRestricted("Bitbucket: workspace not allowed");
}

async function enforceAtlassianSiteRestriction(
  allowed: string[],
  accessToken: string,
) {
  const { data: resources } = await fetchJsonOrForbidden<
    Array<{ name: string }>
  >(
    "https://api.atlassian.com/oauth/token/accessible-resources",
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/json",
      },
    },
    "Atlassian: failed to fetch accessible resources",
  );
  if (!resources.some((resource) => allowed.includes(resource.name))) {
    throw accessRestricted("Atlassian: site not allowed");
  }
}

async function enforceSlackWorkspaceRestriction(
  allowed: string[],
  accessToken: string,
) {
  const { data } = await fetchJsonOrForbidden<{
    ok: boolean;
    team_id?: string;
  }>(
    "https://slack.com/api/auth.test",
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    },
    "Slack: failed to call auth.test",
  );
  if (!data.ok || !data.team_id || !allowed.includes(data.team_id)) {
    throw accessRestricted("Slack: workspace not allowed");
  }
}

async function enforceMicrosoftTenantRestriction(
  allowed: string[],
  idToken: string,
) {
  const { tid } = decodeJwtPayload(idToken);
  if (typeof tid !== "string" || !allowed.includes(tid)) {
    throw accessRestricted("Microsoft Entra ID: tenant not allowed");
  }
}

async function enforceSalesforceOrganizationRestriction(
  allowed: string[],
  accessToken: string,
) {
  const { data } = await fetchJsonOrForbidden<{ organization_id?: string }>(
    "https://login.salesforce.com/services/oauth2/userinfo",
    { headers: { Authorization: `Bearer ${accessToken}` } },
    "Salesforce: failed to fetch userinfo",
  );
  // An ID has 15 characters, or 18 with a checksum. Operators may have either.
  const organization = data.organization_id?.slice(0, 15);
  if (
    !organization ||
    !allowed.some((org) => org.slice(0, 15) === organization)
  ) {
    throw accessRestricted("Salesforce: organization not allowed");
  }
}

const PROVIDER_RESTRICTIONS: Record<string, ProviderRestriction> = {
  atlassian: {
    label: "Atlassian",
    envKey: "AIRBROKE_ATLASSIAN_SITES",
    enforce: enforceAtlassianSiteRestriction,
  },
  bitbucket: {
    label: "Bitbucket",
    envKey: "AIRBROKE_BITBUCKET_WORKSPACES",
    enforce: enforceBitbucketWorkspaceRestriction,
  },
  github: {
    label: "GitHub",
    envKey: "AIRBROKE_GITHUB_ORGS",
    enforce: enforceGithubOrganizationRestriction,
  },
  gitlab: {
    label: "GitLab",
    envKey: "AIRBROKE_GITLAB_GROUPS",
    enforce: enforceGitlabGroupRestriction,
  },
  microsoft: {
    label: "Microsoft Entra ID",
    envKey: "AIRBROKE_MICROSOFT_ENTRA_ID_TENANTS",
    enforce: enforceMicrosoftTenantRestriction,
    token: "idToken",
  },
  salesforce: {
    label: "Salesforce",
    envKey: "AIRBROKE_SALESFORCE_ORGS",
    enforce: enforceSalesforceOrganizationRestriction,
  },
  slack: {
    label: "Slack",
    envKey: "AIRBROKE_SLACK_WORKSPACES",
    enforce: enforceSlackWorkspaceRestriction,
  },
};

/** Enforce provider-specific restrictions (org, group, workspace, tenant). */
async function enforceProviderRestrictions(
  providerId: string,
  tokens: ProviderTokens,
) {
  const restriction = PROVIDER_RESTRICTIONS[providerId];
  if (!restriction) return;
  const allowed = envList(restriction.envKey);
  if (!allowed) return;

  const token = tokens[restriction.token ?? "accessToken"];
  if (!token) {
    throw accessCheckFailed(`${restriction.label}: missing token`);
  }
  try {
    await restriction.enforce(allowed, token);
  } catch (error) {
    if (error instanceof APIError) throw error;
    authLogger.log("error", "Provider access check failed", error);
    throw accessCheckFailed(`${restriction.label}: access check failed`);
  }
}

/** Apply every configured restriction to a user signing in with an account. */
async function assertSignInAllowed(
  userId: string,
  account: ProviderTokens & { providerId: string },
) {
  const user = await db.user.findUnique({
    where: { id: userId },
    select: { email: true, emailVerified: true },
  });
  enforceEmailDomainForProvider(
    user?.email,
    user?.emailVerified,
    account.providerId,
  );
  await enforceProviderRestrictions(account.providerId, account);
}

// ---------------------------------------------------------------------------
// Provider profiles
// ---------------------------------------------------------------------------
// Better Auth calls mapProfileToUser after the provider has authenticated the
// user and before it looks up the account, for built-in and generic providers.

function prepareSocialProvider(
  providerId: string,
  config: SocialProviderConfig,
): SocialProviderConfig {
  return {
    ...config,
    async mapProfileToUser(profile: Record<string, unknown>) {
      if (providerId === "microsoft") {
        // Better Auth 1.6 and Auth.js stored `sub`; Better Auth 1.7 uses `oid`.
        await adoptLegacyAccountId(providerId, profile.sub, profile.oid);
      }
      if (typeof profile.email === "string") {
        await deleteEmptyUser({ email: profile.email.toLowerCase() });
      }
      // getAccountFields receives this result but not the provider profile.
      return providerId === "gitlab" ? { gitlabUserId: profile.id } : {};
    },
    // Runs before Better Auth matches the account. Unlike in mapProfileToUser,
    // an error thrown here returns the user to the sign-in page.
    async getAccountFields(
      _tokens: unknown,
      user: { email?: string | null; gitlabUserId?: unknown },
    ) {
      if (providerId !== "gitlab") return null;

      const issuer = gitlabBaseUrl();
      if (
        !(await isAccountFromIssuer(
          providerId,
          String(user.gitlabUserId),
          issuer,
          GITLAB_COM_URL,
          user.email,
        ))
      ) {
        throw new APIError("FORBIDDEN", {
          code: "account_conflict",
          message: "GitLab: the account belongs to a different user",
        });
      }
      return { issuer };
    },
  };
}

function prepareGenericProvider(
  config: GenericOAuthConfig,
): GenericOAuthConfig {
  return {
    ...config,
    async mapProfileToUser(profile) {
      if (config.providerId === "bitbucket") {
        // Auth.js stored the Atlassian account ID instead of the user UUID.
        await adoptLegacyAccountId(
          config.providerId,
          profile.atlassianAccountId,
          profile.id,
        );
      }
      if (profile.email) {
        await deleteEmptyUser({ email: profile.email.toLowerCase() });
      }
      return (await config.mapProfileToUser?.(profile)) ?? {};
    },
  };
}

// ---------------------------------------------------------------------------
// Lazy Better Auth instance
// ---------------------------------------------------------------------------
// NOTE: User and account creation are deliberately not wrapped in a transaction
// (prismaAdapter's `transaction` option): the account hook calls the provider,
// which must not hold a database transaction open. A rejected first sign-in
// deletes the user it created instead, and the provider profile step clears what
// an interrupted one left behind.
// ---------------------------------------------------------------------------

function createAuth() {
  // Requests whose account hook already applied the restrictions, so that the
  // session hook of the same first sign-in does not repeat the provider calls.
  const allowedUserByRequest = new WeakMap<object, string>();

  return betterAuth({
    database: prismaAdapter(db, { provider: "postgresql" }),
    onAPIError: { errorURL: "/signin" },
    baseURL: process.env.BETTER_AUTH_URL,
    secret: process.env.BETTER_AUTH_SECRET,
    logger: authLogger,
    advanced: {
      ipAddress: {
        ipAddressHeaders: envList("AIRBROKE_AUTH_IP_HEADERS"),
      },
    },
    socialProviders: Object.fromEntries(
      Object.entries(buildSocialProviders()).map(([id, config]) => [
        id,
        prepareSocialProvider(id, config),
      ]),
    ),
    plugins: [
      nextCookies(),
      genericOAuth({
        config: buildGenericOAuthConfig().map(prepareGenericProvider),
      }),
    ],
    databaseHooks: {
      user: {
        create: {
          before: async (user) => {
            // Not every provider sends a name; remarks and menus show it.
            const name = user.name?.trim() ? user.name : user.email;
            return { data: { ...user, name } };
          },
        },
      },
      session: {
        create: {
          before: async (session, context) => {
            if (
              context &&
              allowedUserByRequest.get(context) === session.userId
            ) {
              return { data: session };
            }

            const currentAccount = await db.account.findFirst({
              where: { userId: session.userId },
              orderBy: { updatedAt: "desc" },
              select: {
                providerId: true,
                accessToken: true,
                idToken: true,
              },
            });
            // Every sign-in goes through a provider account. Without one there
            // is no telling which restrictions apply.
            if (!currentAccount) {
              throw accessCheckFailed("No account to sign in with");
            }
            await assertSignInAllowed(session.userId, currentAccount);

            return { data: session };
          },
        },
      },
      account: {
        create: {
          before: async (account, context) => {
            try {
              await assertSignInAllowed(account.userId, account);
            } catch (error) {
              await deleteEmptyUser({ id: account.userId });
              throw error;
            }
            if (context) allowedUserByRequest.set(context, account.userId);
            return { data: account };
          },
        },
      },
    },
    account: {
      additionalFields: {
        // Better Auth stores only declared fields.
        issuer: { type: "string", required: false, returned: false },
      },
      accountLinking: {
        enabled: true,
      },
    },
  });
}

let _auth: ReturnType<typeof createAuth> | null = null;

/** Lazy getter — constructs Better Auth on first call, fails loudly if env is missing. */
export function getAuth() {
  if (!_auth) {
    _auth = createAuth();
  }
  return _auth;
}
