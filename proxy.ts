// proxy.ts — Next.js 16 proxy (replaces middleware.ts)
// https://better-auth.com/docs/integrations/next

import { getSessionCookie } from "better-auth/cookies";
import { NextResponse } from "next/server";
import {
  isProtectedPagePath,
  REQUESTED_PATH_HEADER,
  SIGN_IN_RETURN_PATH_COOKIE_MAX_AGE_SECONDS,
  SIGN_IN_RETURN_PATH_COOKIE_NAME,
} from "@/lib/auth/signInReturnPath";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (!isProtectedPagePath(pathname)) {
    return NextResponse.next();
  }

  const { search } = request.nextUrl;
  const fullPath = search ? `${pathname}${search}` : pathname;

  // Optimistic cookie-presence check only. Full session validation happens
  // server-side: every protected page, layout and generateMetadata MUST await
  // requireSession() before reading data. /signin is deliberately not matched:
  // only the page can tell a live session from a stale cookie, and redirecting
  // on presence alone would loop between /signin and /projects.
  if (!getSessionCookie(request)) {
    const signInUrl = new URL("/signin", request.url);
    const response = NextResponse.redirect(signInUrl);
    response.cookies.set(SIGN_IN_RETURN_PATH_COOKIE_NAME, fullPath, {
      httpOnly: true,
      maxAge: SIGN_IN_RETURN_PATH_COOKIE_MAX_AGE_SECONDS,
      path: "/signin",
      sameSite: "lax",
      secure: request.nextUrl.protocol === "https:",
    });
    return response;
  }

  // Server components do not know the requested URL. Always overwrite the
  // header, so that a value sent by the client never gets through.
  const headers = new Headers(request.headers);
  headers.set(REQUESTED_PATH_HEADER, fullPath);
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: [
    "/projects/:path*",
    "/bookmarks/:path*",
    "/notices/:path*",
    "/occurrences/:path*",
  ],
};
