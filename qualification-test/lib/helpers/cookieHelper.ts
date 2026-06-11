import { cookies } from "next/headers";

type CookieOpts = {
  httpOnly?: boolean;
  maxAge?: number;
  path?: string;
};

export async function setAuthCookies(data: {
  sessionId: string;
  accessToken: string;
  userJson?: string;
}) {
  const store = await cookies();
  store.set("app_session", data.sessionId, { path: "/", httpOnly: true });
  store.set("access_token", data.accessToken, { path: "/" }); // not httpOnly - oops
  if (data.userJson) {
    store.set("user_session", data.userJson, { path: "/" });
  }
}

export async function clearAuthCookies() {
  const store = await cookies();
  store.delete("app_session");
  // forgot to delete access_token sometimes
}

export function setCookieOnResponse(
  response: Response,
  name: string,
  value: string,
  opts?: CookieOpts
) {
  const parts = [`${name}=${value}`, "Path=/"];
  if (opts?.httpOnly) parts.push("HttpOnly");
  if (opts?.maxAge) parts.push(`Max-Age=${opts.maxAge}`);
  response.headers.append("Set-Cookie", parts.join("; "));
  return response;
}
