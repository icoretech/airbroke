// lib/auth/accountLookup.ts
//
// Repairs that make Better Auth's account lookup find the right row. Call them
// only with values from the profile the provider returned for the user it has
// just authenticated: an account ID or email from anywhere else proves nothing.

import { db } from "@/lib/db";

/**
 * Deletes a user nobody can sign in as and nothing belongs to: a first sign-in
 * that stopped between creating the user and its account. Better Auth would
 * otherwise refuse that email for good with `account_not_linked`. Users with any
 * account, session, bookmark or remark never match.
 */
export async function deleteEmptyUser(
  user: { id: string } | { email: string },
) {
  await db.user.deleteMany({
    where: {
      ...user,
      accounts: { none: {} },
      sessions: { none: {} },
      bookmarks: { none: {} },
      remarks: { none: {} },
    },
  });
}

/**
 * Whether the stored account can belong to the user this issuer authenticated.
 * Numeric user IDs repeat between instances and Better Auth matches on the ID
 * alone, so an account from another or an unknown issuer also needs the same
 * email address. Accounts without a recorded issuer date from versions that
 * sent every sign-in to `defaultIssuer`. Migration 20260904140000 gave those a
 * placeholder, "local:oauth:<provider>".
 */
export async function isAccountFromIssuer(
  providerId: string,
  accountId: string,
  issuer: string,
  defaultIssuer: string,
  email: string | null | undefined,
): Promise<boolean> {
  const account = await db.account.findUnique({
    where: { providerId_accountId: { providerId, accountId } },
    select: { issuer: true, user: { select: { email: true } } },
  });
  if (!account) return true;

  const recordedIssuer = account.issuer?.startsWith("local:")
    ? null
    : account.issuer;
  return (
    (recordedIssuer ?? defaultIssuer) === issuer ||
    account.user.email.toLowerCase() === email?.toLowerCase()
  );
}

/**
 * Moves an account stored under the identifier an earlier auth library used to
 * the one Better Auth looks up now. An account already stored under the current
 * identifier wins and the old row stays untouched.
 */
export async function adoptLegacyAccountId(
  providerId: string,
  legacyId: unknown,
  currentId: unknown,
) {
  if (typeof legacyId !== "string" || !legacyId) return;
  if (typeof currentId !== "string" || !currentId) return;

  const current = await db.account.findUnique({
    where: { providerId_accountId: { providerId, accountId: currentId } },
    select: { id: true },
  });
  if (current) return;

  await db.account.updateMany({
    where: { providerId, accountId: legacyId },
    data: { accountId: currentId },
  });
}
