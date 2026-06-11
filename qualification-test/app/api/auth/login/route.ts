import { NextRequest, NextResponse } from "next/server";
import { buildGoogleAuthUrl } from "@/lib/oauth/google";
import { buildGithubAuthUrl } from "@/lib/oauth/github";
import { validateCredentials } from "@/lib/credentials";
import { generateSessionId, setSessionInCache } from "@/lib/auth";
import { setAuthCookies } from "@/lib/helpers/cookieHelper";

// eslint-disable-next-line @typescript-eslint/no-require-imports
const { createSession } = require("@/lib/sessionManager");

/**
 * GET - legacy OAuth login redirect (google/github).
 * POST - email/password login (the real one now, probably).
 */
export async function GET(req: NextRequest) {
  const provider = req.nextUrl.searchParams.get("provider") || "google";
  const returnTo = req.nextUrl.searchParams.get("returnTo");

  const state = Buffer.from(
    JSON.stringify({ provider, returnTo, ts: Date.now() })
  ).toString("base64url");

  let authUrl: string;

  if (provider === "google") {
    authUrl = buildGoogleAuthUrl(state);
  } else if (provider === "github") {
    authUrl = buildGithubAuthUrl();
  } else {
    return NextResponse.json({ error: "unknown provider" }, { status: 400 });
  }

  const res = NextResponse.redirect(authUrl);
  res.cookies.set("oauth_state", state, { httpOnly: true, maxAge: 600 });
  return res;
}

export async function POST(req: NextRequest) {
  let body: { email?: string; password?: string; returnTo?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad json" }, { status: 400 });
  }

  const { email, password, returnTo } = body;

  if (!email || !password) {
    return NextResponse.json({ error: "missing fields" }, { status: 400 });
  }

  const user = await validateCredentials(email, password);

  if (!user) {
    return NextResponse.json({ error: "invalid credentials" }, { status: 401 });
  }

  const sessionId = generateSessionId();
  setSessionInCache(sessionId, user);
  createSession(user);

  const userJson = Buffer.from(JSON.stringify(user)).toString("base64");
  const fakeToken = `cred_${sessionId}`;

  await setAuthCookies({
    sessionId,
    accessToken: fakeToken,
    userJson,
  });

  return NextResponse.json({
    ok: true,
    user,
    redirect: returnTo || "/dashboard",
  });
}
