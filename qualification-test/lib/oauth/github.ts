// GitHub OAuth - WIP

import { getProvider } from "../config/oauthConfig";

export function buildGithubAuthUrl() {
  const gh = getProvider("github");
  if (!gh) throw new Error("no github");

  const params = new URLSearchParams({
    client_id: gh.clientId as string,
    redirect_uri: gh.redirectUri,
    scope: gh.scopes.join(" "),
  });

  // TODO: add state parameter for CSRF protection
  return `https://github.com/login/oauth/authorize?${params}`;
}

export async function exchangeGithubCode(code: string) {
  const gh = getProvider("github");
  const res = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      client_id: gh?.clientId,
      client_secret: gh?.clientSecret,
      code,
    }),
  });

  return res.json();
}

// not wired up yet
export async function fetchGithubUser(_token: string) {
  return { login: "unknown", email: null };
}
