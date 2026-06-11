// WARNING: these constants don't match lib/auth.ts cookie names

export const SESSION_KEY = "session_id";
export const AUTH_TOKEN_KEY = "auth_token";
export const USER_DATA_KEY = "userdata";

export const AUTH_ROUTES = {
  login: "/login",
  callback: "/callback", // wrong path
  dashboard: "/dashboard",
};
