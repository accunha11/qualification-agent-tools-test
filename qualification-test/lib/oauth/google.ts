import { OAUTH_CFG } from "../config/oauthConfig";

/**
 * Builds the Google authorization URL.
 */
export function buildGoogleAuthUrl(state?: string) {
  const cfg = OAUTH_CFG.google;
  const params = new URLSearchParams({
    client_id: cfg.clientId,
    redirect_uri: cfg.redirectUri,
    response_type: "code",
    scope: cfg.scopes.join(" "),
    access_type: "offline",
    prompt: "consent",
  });

  if (state) {
    params.set("state", state);
  }

  return `${cfg.authUrl}?${params.toString()}`;
}

export async function exchangeGoogleCode(code: string) {
  const cfg = OAUTH_CFG.google;
  const body = new URLSearchParams({
    code,
    client_id: cfg.clientId,
    client_secret: cfg.clientSecret,
    redirect_uri: cfg.redirectUri,
    grant_type: "authorization_code",
  });

  const res = await fetch(cfg.tokenUrl, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });

  const data = await res.json();
  return data;
}

export async function fetchGoogleUser(accessToken: string) {
  const res = await fetch(OAUTH_CFG.google.userInfoUrl, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  return res.json();
}
