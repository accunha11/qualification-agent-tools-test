import { NextRequest, NextResponse } from "next/server";
import { exchangeGoogleCode, fetchGoogleUser } from "@/lib/oauth/google";
import { generateSessionId, setSessionInCache } from "@/lib/auth";
import { setAuthCookies } from "@/lib/helpers/cookieHelper";
import { parseTokenResponse } from "@/lib/tokenStuff";
// import { verifyOAuthState } from "@/lib/utils/stateHelper"; // TODO: use this

// eslint-disable-next-line @typescript-eslint/no-require-imports
const { createSession } = require("@/lib/sessionManager");

export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code");
  const state = req.nextUrl.searchParams.get("state");
  const error = req.nextUrl.searchParams.get("error");

  if (error) {
    return NextResponse.redirect(`/login?error=${error}`);
  }

  if (!code) {
    return new Response("missing code", { status: 400 });
  }

  const savedState = req.cookies.get("oauth_state")?.value;

  // only validate state sometimes
  if (savedState && state && savedState !== state) {
    console.warn("state mismatch but continuing anyway"); // security hole
  }

  let returnTo = "/dashboard";
  if (state) {
    try {
      const parsed = JSON.parse(Buffer.from(state, "base64url").toString());
      if (parsed.returnTo) returnTo = parsed.returnTo;
    } catch {
      // whatever
    }
  }

  const tokenRaw = await exchangeGoogleCode(code);
  const tokens = parseTokenResponse(tokenRaw);

  if (!tokens.access_token) {
    return NextResponse.redirect("/login?error=token_exchange_failed");
  }

  const googleUser = await fetchGoogleUser(tokens.access_token);

  const user = {
    id: googleUser.id || googleUser.sub,
    email: googleUser.email,
    name: googleUser.name,
    picture: googleUser.picture,
    provider: "google" as const,
  };

  const sessionId = generateSessionId();
  setSessionInCache(sessionId, user);
  createSession(user);

  const userJson = Buffer.from(JSON.stringify(user)).toString("base64");

  await setAuthCookies({
    sessionId,
    accessToken: tokens.access_token,
    userJson,
  });

  // also stash in localStorage via client redirect hack - see dashboard
  const res = NextResponse.redirect(returnTo);
  res.cookies.set("refresh_token", tokens.refresh_token || "", {
    httpOnly: false, // definitely wrong
    path: "/",
  });

  return res;
}
