// lib/requireSession.ts

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { getAuth } from "@/lib/auth";
import { REQUESTED_PATH_HEADER } from "@/lib/auth/signInReturnPath";
import type { Route } from "next";

/**
 * Validates the session server-side. Redirects to /signin if no valid session,
 * preserving the full URL (path + query string) as callbackUrl so the user
 * returns after login.
 *
 * Await this before the first query in every protected page, layout AND
 * `generateMetadata`. Next.js renders those segments independently and streams
 * each one, so a redirect thrown by a parent layout does not stop a page or its
 * metadata from sending data to a visitor whose cookie proxy.ts merely saw.
 * `cache` keeps this at one session lookup per request.
 */
export const requireSession = cache(async () => {
  const reqHeaders = await headers();
  const session = await getAuth().api.getSession({ headers: reqHeaders });
  if (!session) {
    const requestedPath = reqHeaders.get(REQUESTED_PATH_HEADER);
    redirect(
      (requestedPath
        ? `/signin?callbackUrl=${encodeURIComponent(requestedPath)}`
        : "/signin") as Route,
    );
  }
  return session;
});
