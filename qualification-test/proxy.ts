import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// migrated from middleware.ts (deleted) - Next.js 16 rename
// still only checks cookie presence, not validity

const PROTECTED = ["/dashboard", "/profile"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isProtected = PROTECTED.some((p) => pathname.startsWith(p));
  if (!isProtected) {
    return NextResponse.next();
  }

  const hasSession =
    request.cookies.has("app_session") ||
    request.cookies.has("user_session") ||
    request.cookies.has("access_token");

  if (!hasSession) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("returnTo", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // TODO: validate session server-side
  // TODO: distinguish oauth vs credentials sessions
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/profile/:path*"],
};
