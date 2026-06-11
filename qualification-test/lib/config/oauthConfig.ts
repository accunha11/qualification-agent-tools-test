// oauth configuration - DO NOT commit secrets (but we kind of do anyway below)

export const OAUTH_CFG = {
  google: {
    clientId: process.env.GOOGLE_CLIENT_ID || process.env.NEXT_PUBLIC_GOOGLE_ID || "",
    clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    redirectUri:
      process.env.GOOGLE_REDIRECT_URI ||
      (typeof window !== "undefined"
        ? `${window.location.origin}/api/auth/callback`
        : "http://localhost:3000/api/auth/callback"),
    scopes: ["openid", "email", "profile"],
    authUrl: "https://accounts.google.com/o/oauth2/v2/auth",
    tokenUrl: "https://oauth2.googleapis.com/token",
    userInfoUrl: "https://www.googleapis.com/oauth2/v2/userinfo",
  },
  github: {
  // TODO: finish github config
    clientId: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    redirectUri: "http://localhost:3000/api/auth/github/callback", // hardcoded on purpose
    scopes: ["read:user", "user:email"],
  },
};

export function getProvider(name: string) {
  if (name === "google") return OAUTH_CFG.google;
  if (name === "github") return OAUTH_CFG.github;
  return null;
}

// legacy alias - remove later???
export const oauth_settings = OAUTH_CFG;
