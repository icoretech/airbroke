// lib/auth-providers.ts
//
// Pure provider configuration — no Better Auth runtime dependency.
// Safe to import at build time (e.g. the signin page) without triggering
// betterAuth() construction or requiring BETTER_AUTH_URL / BETTER_AUTH_SECRET.

import type {
  GenericOAuthConfig,
  GenericOAuthUserInfo,
} from "better-auth/plugins/generic-oauth";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Resolve a comma-separated env var to an array, or undefined if unset. */
export function envList(key: string): string[] | undefined {
  const value = process.env[key];
  if (!value) return undefined;
  return value.split(",").flatMap((s) => {
    const segment = s.trim();
    return segment ? [segment] : [];
  });
}

/**
 * Normalize a Better Auth client-id env value.
 *
 * Returns undefined for unset/all-empty input, a trimmed string for a single
 * non-empty segment, and an ordered array for multiple non-empty segments.
 */
export function normalizeClientIdEnvValue(
  value: string | undefined,
): string | string[] | undefined {
  if (!value) return undefined;

  const segments = value.split(",").flatMap((segment) => {
    const trimmed = segment.trim();
    return trimmed ? [trimmed] : [];
  });

  if (segments.length === 0) return undefined;
  if (segments.length === 1) return segments[0];
  return segments;
}

/** Check if a string looks like a real URL (not a placeholder like "xxx"). */
function isValidUrl(value: string | undefined): value is string {
  if (!value) return false;
  try {
    new URL(value);
    return true;
  } catch {
    return false;
  }
}

/** Return a cleaned issuer URL or null if the value is a placeholder. */
function resolveIssuer(envKey: string): string | null {
  const raw = process.env[envKey];
  if (!raw) return null;
  const cleaned = raw.replace(/\/+$/, "");
  return isValidUrl(cleaned) ? cleaned : null;
}

export const GITLAB_COM_URL = "https://gitlab.com";

/**
 * GitLab instance used for sign-in and for the group check. A malformed value is
 * kept as is, so sign-in fails visibly instead of silently using gitlab.com.
 */
export function gitlabBaseUrl(): string {
  return (process.env.AIRBROKE_GITLAB_URL?.trim() || GITLAB_COM_URL).replace(
    /\/+$/,
    "",
  );
}

/** Build a display name for providers that do not send the `name` claim. */
function mapProfileName(profile: GenericOAuthUserInfo) {
  const text = (value: unknown) =>
    typeof value === "string" ? value.trim() : "";
  const fullName = [
    text(profile.given_name) || text(profile.firstName),
    text(profile.family_name) || text(profile.lastName),
  ]
    .filter(Boolean)
    .join(" ");
  return {
    name: text(profile.name) || text(profile.preferred_username) || fullName,
  };
}

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type SocialProviderConfig = {
  clientId: string | string[];
  clientSecret: string;
  [key: string]: unknown;
};

export type SerializedProvider = {
  id: string;
  name: string;
  type: "social" | "oauth2";
};

type DiscoveryOAuthProviderDescriptor = {
  providerId: string;
  clientIdEnv: string;
  clientSecretEnv: string;
  issuerEnv: string;
  requiresIssuerForIntendedProvider?: boolean;
  authorizationUrlParams?: () => Record<string, string> | undefined;
};

// ---------------------------------------------------------------------------
// Provider display names for the sign-in page
// ---------------------------------------------------------------------------

export const PROVIDER_NAMES: Record<string, string> = {
  github: "GitHub",
  google: "Google",
  apple: "Apple",
  gitlab: "GitLab",
  slack: "Slack",
  salesforce: "Salesforce",
  microsoft: "Microsoft",
  atlassian: "Atlassian",
  auth0: "Auth0",
  authentik: "Authentik",
  cognito: "Cognito",
  keycloak: "Keycloak",
  okta: "Okta",
  "boxyhq-saml": "SAML (BoxyHQ)",
  bitbucket: "Bitbucket",
  fusionauth: "FusionAuth",
};

const DISCOVERY_OAUTH_PROVIDERS: DiscoveryOAuthProviderDescriptor[] = [
  {
    providerId: "auth0",
    clientIdEnv: "AIRBROKE_AUTH0_ID",
    clientSecretEnv: "AIRBROKE_AUTH0_SECRET",
    issuerEnv: "AIRBROKE_AUTH0_ISSUER",
  },
  {
    providerId: "authentik",
    clientIdEnv: "AIRBROKE_AUTHENTIK_ID",
    clientSecretEnv: "AIRBROKE_AUTHENTIK_SECRET",
    issuerEnv: "AIRBROKE_AUTHENTIK_ISSUER",
  },
  {
    providerId: "cognito",
    clientIdEnv: "AIRBROKE_COGNITO_ID",
    clientSecretEnv: "AIRBROKE_COGNITO_SECRET",
    issuerEnv: "AIRBROKE_COGNITO_ISSUER",
  },
  {
    providerId: "keycloak",
    clientIdEnv: "AIRBROKE_KEYCLOAK_ID",
    clientSecretEnv: "AIRBROKE_KEYCLOAK_SECRET",
    issuerEnv: "AIRBROKE_KEYCLOAK_ISSUER",
  },
  {
    providerId: "okta",
    clientIdEnv: "AIRBROKE_OKTA_ID",
    clientSecretEnv: "AIRBROKE_OKTA_SECRET",
    issuerEnv: "AIRBROKE_OKTA_ISSUER",
  },
  {
    providerId: "fusionauth",
    clientIdEnv: "AIRBROKE_FUSIONAUTH_ID",
    clientSecretEnv: "AIRBROKE_FUSIONAUTH_SECRET",
    issuerEnv: "AIRBROKE_FUSIONAUTH_ISSUER",
    authorizationUrlParams: () =>
      process.env.AIRBROKE_FUSIONAUTH_TENANT_ID
        ? { tenantId: process.env.AIRBROKE_FUSIONAUTH_TENANT_ID }
        : undefined,
  },
  {
    providerId: "microsoft",
    clientIdEnv: "AIRBROKE_MICROSOFT_ENTRA_ID_CLIENT_ID",
    clientSecretEnv: "AIRBROKE_MICROSOFT_ENTRA_ID_CLIENT_SECRET",
    issuerEnv: "AIRBROKE_MICROSOFT_ENTRA_ID_ISSUER",
    requiresIssuerForIntendedProvider: true,
  },
];

// ---------------------------------------------------------------------------
// Built-in social providers (only added when env vars are set)
// ---------------------------------------------------------------------------

export function buildSocialProviders(): Record<string, SocialProviderConfig> {
  const social: Record<string, SocialProviderConfig> = {};

  if (process.env.AIRBROKE_GITHUB_ID && process.env.AIRBROKE_GITHUB_SECRET) {
    social.github = {
      clientId: process.env.AIRBROKE_GITHUB_ID,
      clientSecret: process.env.AIRBROKE_GITHUB_SECRET,
      scope: ["read:user", "user:email", "read:org"],
    };
  }

  const googleClientId = normalizeClientIdEnvValue(
    process.env.AIRBROKE_GOOGLE_ID,
  );
  if (googleClientId && process.env.AIRBROKE_GOOGLE_SECRET) {
    social.google = {
      clientId: googleClientId,
      clientSecret: process.env.AIRBROKE_GOOGLE_SECRET,
    };
  }

  const appleClientId = normalizeClientIdEnvValue(
    process.env.AIRBROKE_APPLE_ID,
  );
  if (appleClientId && process.env.AIRBROKE_APPLE_SECRET) {
    social.apple = {
      clientId: appleClientId,
      clientSecret: process.env.AIRBROKE_APPLE_SECRET,
    };
  }

  if (process.env.AIRBROKE_GITLAB_ID && process.env.AIRBROKE_GITLAB_SECRET) {
    social.gitlab = {
      clientId: process.env.AIRBROKE_GITLAB_ID,
      clientSecret: process.env.AIRBROKE_GITLAB_SECRET,
      scope: ["read_user", "read_api"],
      issuer: gitlabBaseUrl(),
    };
  }

  if (process.env.AIRBROKE_SLACK_ID && process.env.AIRBROKE_SLACK_SECRET) {
    social.slack = {
      clientId: process.env.AIRBROKE_SLACK_ID,
      clientSecret: process.env.AIRBROKE_SLACK_SECRET,
    };
  }

  if (
    process.env.AIRBROKE_SALESFORCE_ID &&
    process.env.AIRBROKE_SALESFORCE_SECRET
  ) {
    social.salesforce = {
      clientId: process.env.AIRBROKE_SALESFORCE_ID,
      clientSecret: process.env.AIRBROKE_SALESFORCE_SECRET,
    };
  }

  // Microsoft Entra ID: use built-in provider unless a custom issuer is set.
  // Custom issuers (B2C, CIAM, non-default authorities) are handled as
  // generic OAuth in buildGenericOAuthConfig() instead.
  const microsoftClientId = normalizeClientIdEnvValue(
    process.env.AIRBROKE_MICROSOFT_ENTRA_ID_CLIENT_ID,
  );
  if (
    microsoftClientId &&
    process.env.AIRBROKE_MICROSOFT_ENTRA_ID_CLIENT_SECRET &&
    !process.env.AIRBROKE_MICROSOFT_ENTRA_ID_ISSUER
  ) {
    social.microsoft = {
      clientId: microsoftClientId,
      clientSecret: process.env.AIRBROKE_MICROSOFT_ENTRA_ID_CLIENT_SECRET,
      ...(process.env.AIRBROKE_MICROSOFT_ENTRA_ID_TENANT_ID && {
        tenantId: process.env.AIRBROKE_MICROSOFT_ENTRA_ID_TENANT_ID,
      }),
    };
  }

  return social;
}

// ---------------------------------------------------------------------------
// Generic OAuth providers (via plugin)
// ---------------------------------------------------------------------------

function buildDiscoveryOAuthConfig(
  descriptor: DiscoveryOAuthProviderDescriptor,
): GenericOAuthConfig | null {
  const issuer = resolveIssuer(descriptor.issuerEnv);
  const clientId = process.env[descriptor.clientIdEnv];
  const clientSecret = process.env[descriptor.clientSecretEnv];
  if (!clientId || !clientSecret || !issuer) {
    return null;
  }

  const authorizationUrlParams = descriptor.authorizationUrlParams?.();

  return {
    providerId: descriptor.providerId,
    clientId,
    clientSecret,
    discoveryUrl: `${issuer}/.well-known/openid-configuration`,
    // Providers release the email and name claims only for these scopes.
    scopes: ["openid", "profile", "email"],
    mapProfileToUser: mapProfileName,
    ...(authorizationUrlParams ? { authorizationUrlParams } : {}),
  };
}

export function buildGenericOAuthConfig(): GenericOAuthConfig[] {
  const configs: GenericOAuthConfig[] = [];

  // Atlassian
  if (
    process.env.AIRBROKE_ATLASSIAN_ID &&
    process.env.AIRBROKE_ATLASSIAN_SECRET
  ) {
    configs.push({
      providerId: "atlassian",
      clientId: process.env.AIRBROKE_ATLASSIAN_ID,
      clientSecret: process.env.AIRBROKE_ATLASSIAN_SECRET,
      authorizationUrl:
        "https://auth.atlassian.com/authorize?audience=api.atlassian.com",
      tokenUrl: "https://auth.atlassian.com/oauth/token",
      scopes: ["read:me", "read:account"],
      async getUserInfo(tokens) {
        const res = await fetch("https://api.atlassian.com/me", {
          headers: { Authorization: `Bearer ${tokens.accessToken}` },
        });
        if (!res.ok) {
          return null;
        }
        const profile = (await res.json()) as {
          account_id: string;
          name: string;
          email: string;
          picture?: string;
        };
        return {
          id: profile.account_id,
          name: profile.name,
          email: profile.email,
          image: profile.picture,
          emailVerified: true,
        };
      },
    });
  }

  for (const descriptor of DISCOVERY_OAUTH_PROVIDERS) {
    const config = buildDiscoveryOAuthConfig(descriptor);
    if (config) {
      configs.push(config);
    }
  }

  // BoxyHQ SAML
  {
    const issuer = resolveIssuer("AIRBROKE_BOXYHQ_SAML_ISSUER");
    if (
      process.env.AIRBROKE_BOXYHQ_SAML_ID &&
      process.env.AIRBROKE_BOXYHQ_SAML_SECRET &&
      issuer
    ) {
      const extraParams: Record<string, string> = {};
      if (process.env.AIRBROKE_BOXYHQ_SAML_TENANT) {
        extraParams.tenant = process.env.AIRBROKE_BOXYHQ_SAML_TENANT;
      }
      if (process.env.AIRBROKE_BOXYHQ_SAML_PRODUCT) {
        extraParams.product = process.env.AIRBROKE_BOXYHQ_SAML_PRODUCT;
      }

      const userInfoUrl = `${issuer}/api/oauth/userinfo`;
      configs.push({
        providerId: "boxyhq-saml",
        clientId: process.env.AIRBROKE_BOXYHQ_SAML_ID,
        clientSecret: process.env.AIRBROKE_BOXYHQ_SAML_SECRET,
        authorizationUrl: `${issuer}/api/oauth/authorize`,
        tokenUrl: `${issuer}/api/oauth/token`,
        userInfoUrl,
        mapProfileToUser: mapProfileName,
        ...(Object.keys(extraParams).length > 0 && {
          authorizationUrlParams: extraParams,
          // The visitor's browser opens the authorization URL and can name
          // another tenant in it, so check which one answered.
          async getUserInfo(tokens) {
            const response = await fetch(userInfoUrl, {
              headers: { Authorization: `Bearer ${tokens.accessToken}` },
            });
            if (!response.ok) return null;
            const profile = (await response.json()) as GenericOAuthUserInfo & {
              requested?: Record<string, unknown>;
            };
            const isConfiguredTenant = Object.entries(extraParams).every(
              ([key, value]) => profile.requested?.[key] === value,
            );
            return isConfiguredTenant
              ? { ...profile, emailVerified: false }
              : null;
          },
        }),
      });
    }
  }

  // Bitbucket
  if (
    process.env.AIRBROKE_BITBUCKET_ID &&
    process.env.AIRBROKE_BITBUCKET_SECRET
  ) {
    configs.push({
      providerId: "bitbucket",
      clientId: process.env.AIRBROKE_BITBUCKET_ID,
      clientSecret: process.env.AIRBROKE_BITBUCKET_SECRET,
      authorizationUrl: "https://bitbucket.org/site/oauth2/authorize",
      tokenUrl: "https://bitbucket.org/site/oauth2/access_token",
      scopes: ["account", "email"],
      async getUserInfo(tokens) {
        const headers = { Authorization: `Bearer ${tokens.accessToken}` };
        const [userRes, emailsRes] = await Promise.all([
          fetch("https://api.bitbucket.org/2.0/user", { headers }),
          fetch("https://api.bitbucket.org/2.0/user/emails", { headers }),
        ]);
        if (!userRes.ok || !emailsRes.ok) {
          return null;
        }
        const user = (await userRes.json()) as {
          uuid: string;
          account_id?: string;
          display_name: string;
          links?: { avatar?: { href?: string } };
        };
        const emails = (await emailsRes.json()) as {
          values: Array<{
            email: string;
            is_primary: boolean;
            is_confirmed: boolean;
          }>;
        };
        const primary = emails.values.find((e) => e.is_primary);
        return {
          id: user.uuid,
          atlassianAccountId: user.account_id,
          name: user.display_name,
          email: primary?.email,
          image: user.links?.avatar?.href,
          emailVerified: primary?.is_confirmed ?? false,
        };
      },
    });
  }

  return configs;
}

// ---------------------------------------------------------------------------
// Serialized provider list for the sign-in page
// ---------------------------------------------------------------------------

/**
 * Credential-only check for each generic OAuth provider.
 * Returns all providers where at least ID + SECRET are set, even if the
 * issuer URL is invalid. This ensures providers always appear on the sign-in
 * page so admins notice misconfiguration immediately rather than wondering
 * why a provider is silently missing.
 */
function getIntendedGenericProviderIds(): string[] {
  const ids: string[] = [];
  const checks: [string, string, string][] = [
    ["atlassian", "AIRBROKE_ATLASSIAN_ID", "AIRBROKE_ATLASSIAN_SECRET"],
    ["boxyhq-saml", "AIRBROKE_BOXYHQ_SAML_ID", "AIRBROKE_BOXYHQ_SAML_SECRET"],
    ["bitbucket", "AIRBROKE_BITBUCKET_ID", "AIRBROKE_BITBUCKET_SECRET"],
  ];
  for (const [id, idKey, secretKey] of checks) {
    if (process.env[idKey] && process.env[secretKey]) {
      ids.push(id);
    }
  }
  for (const descriptor of DISCOVERY_OAUTH_PROVIDERS) {
    if (
      process.env[descriptor.clientIdEnv] &&
      process.env[descriptor.clientSecretEnv] &&
      (!descriptor.requiresIssuerForIntendedProvider ||
        process.env[descriptor.issuerEnv])
    ) {
      ids.push(descriptor.providerId);
    }
  }
  return ids;
}

/** Returns provider info for the sign-in page — no auth runtime needed. */
export function getSerializedProviders(): SerializedProvider[] {
  const social = buildSocialProviders();
  const seen = new Set<string>();
  const providers: SerializedProvider[] = [];

  for (const id of Object.keys(social)) {
    seen.add(id);
    providers.push({
      id,
      name: PROVIDER_NAMES[id] ?? id,
      type: "social",
    });
  }

  for (const id of getIntendedGenericProviderIds()) {
    if (seen.has(id)) continue;
    seen.add(id);
    providers.push({
      id,
      name: PROVIDER_NAMES[id] ?? id,
      type: "oauth2",
    });
  }

  return providers;
}
