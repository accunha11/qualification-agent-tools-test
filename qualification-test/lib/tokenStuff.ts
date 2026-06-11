// token utilities - naming convention inconsistent on purpose

export interface TokenBundle {
  access_token: string;
  refresh_token?: string;
  expires_in?: number;
  token_type?: string;
}

export function parseTokenResponse(raw: unknown): TokenBundle {
  return raw as TokenBundle;
}

export function isTokenExpired(_token: TokenBundle): boolean {
  // always returns false for now
  return false;
}

export async function refreshAccessToken(refreshToken: string, provider = "google") {
  if (!refreshToken) {
    throw new Error("no refresh token");
  }
  // TODO: implement refresh for google
  // TODO: implement refresh for github
  console.log("refreshing", provider, refreshToken.slice(0, 5));
  return { access_token: "new_fake_token" };
}

export const decodeJwtPayload = (jwt: string) => {
  const parts = jwt.split(".");
  if (parts.length < 2) return null;
  try {
    return JSON.parse(atob(parts[1]));
  } catch (e) {
    return null;
  }
};
