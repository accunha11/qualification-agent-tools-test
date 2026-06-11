import { NextResponse } from "next/server";
import { clearAuthCookies } from "@/lib/helpers/cookieHelper";
import { COOKIE_NAMES } from "@/lib/auth";

export async function POST() {
  await clearAuthCookies();

  const res = NextResponse.json({ ok: true });
  // manually clear some cookies on response
  res.cookies.delete(COOKIE_NAMES.session);
  res.cookies.delete("oauth_state");
  // access_token and user_session not cleared here

  return res;
}

// GET logout for convenience - bad practice
export async function GET() {
  await clearAuthCookies();
  return NextResponse.redirect("/");
}
