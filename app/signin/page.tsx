// app/signin/page.tsx
//
// The auth runtime is only used when a session cookie is present, so visitors
// without one still get the page (and its provider list) without a database.

import { getSessionCookie } from "better-auth/cookies";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { getAuth } from "@/lib/auth";
import { getSerializedProviders } from "@/lib/auth/providers";
import {
  SIGN_IN_RETURN_PATH_COOKIE_NAME,
  safeRelativeReturnPath,
} from "@/lib/auth/signInReturnPath";
import { getSingleSearchParam } from "@/lib/routing/routeSearchParams";
import SignInPageClient from "./SignInPageClient";
import { signInErrorMessage } from "./signInErrorMessage";
import type { Route } from "next";

export default async function SignInPage(props: PageProps<"/signin">) {
  await connection();
  const [providers, searchParams, cookieStore] = await Promise.all([
    getSerializedProviders(),
    props.searchParams,
    cookies(),
  ]);
  // The proxy stores the destination in a cookie. requireSession() cannot set
  // cookies while rendering, so it passes the destination in the URL instead.
  const callbackUrl = safeRelativeReturnPath(
    getSingleSearchParam(searchParams, "callbackUrl") ??
      cookieStore.get(SIGN_IN_RETURN_PATH_COOKIE_NAME)?.value,
  );

  const requestHeaders = await headers();
  if (
    getSessionCookie(requestHeaders) &&
    (await getAuth().api.getSession({ headers: requestHeaders }))
  ) {
    redirect(callbackUrl as Route);
  }

  return (
    <SignInPageClient
      providers={providers}
      callbackUrl={callbackUrl}
      errorMessage={signInErrorMessage(
        getSingleSearchParam(searchParams, "error"),
      )}
    />
  );
}
