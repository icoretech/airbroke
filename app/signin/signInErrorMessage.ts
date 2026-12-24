// app/signin/signInErrorMessage.ts

const EXPIRED_MESSAGE = "This sign-in attempt expired. Try again.";

// Codes from lib/auth and from Better Auth's OAuth callback.
const MESSAGES = new Map([
  ["access_denied", "Sign-in was cancelled or refused at the provider."],
  [
    "access_restricted",
    "Your account is not allowed to sign in here. Contact your administrator to request access.",
  ],
  [
    "access_check_failed",
    "Airbroke could not check with the provider whether your account is allowed to sign in. Try again, and contact your administrator if this continues.",
  ],
  [
    "account_conflict",
    "This provider account is linked to a user with a different email address. Contact your administrator.",
  ],
  [
    "account_not_linked",
    "A user with this email address already exists. Sign in with the provider you used before.",
  ],
  [
    "email_not_found",
    "The provider did not share an email address, which Airbroke requires.",
  ],
  [
    "email_not_verified",
    "The provider has not verified your email address. Verify it there, then try again.",
  ],
  ["state_mismatch", EXPIRED_MESSAGE],
  ["state_not_found", EXPIRED_MESSAGE],
]);

/**
 * Fixed text for the error code in the sign-in URL. Anyone can craft that URL,
 * so never show the code or `error_description` themselves.
 */
export function signInErrorMessage(code: string | undefined): string | null {
  if (!code) return null;
  return MESSAGES.get(code) ?? "An error occurred during sign-in.";
}
