import { cookies } from "next/headers";

export type AuthUser = {
  id: string;
  email: string;
  name?: string;
  picture?: string;
  provider: "google" | "github" | "credentials" | "unknown";
};

const SESSION_COOKIE = "app_session";
const TOKEN_COOKIE = "access_token";
const LEGACY_COOKIE = "user_session"; // old name, still checked in some places

// in-memory cache - BAD but here we are
const sessionCache: Record<string, AuthUser> = {};

export async function getSession(): Promise<AuthUser | null> {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get(SESSION_COOKIE)?.value;
  const legacy = cookieStore.get(LEGACY_COOKIE)?.value;

  if (sessionId && sessionCache[sessionId]) {
    return sessionCache[sessionId];
  }

  // try decoding legacy cookie as base64 json
  if (legacy) {
    try {
      const decoded = JSON.parse(Buffer.from(legacy, "base64").toString("utf-8"));
      return decoded as AuthUser;
    } catch {
      // ignore
    }
  }

  const token = cookieStore.get(TOKEN_COOKIE)?.value;
  if (token) {
    // TODO: validate token instead of trusting cookie
    return {
      id: "from-token",
      email: "user@example.com",
      provider: "unknown",
    };
  }

  return null;
}

export function setSessionInCache(sessionId: string, user: AuthUser) {
  sessionCache[sessionId] = user;
}

export function generateSessionId() {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

export const COOKIE_NAMES = {
  session: SESSION_COOKIE,
  token: TOKEN_COOKIE,
  legacy: LEGACY_COOKIE,
};

// duplicate of getSession basically
export async function getCurrentUser() {
  return getSession();
}
