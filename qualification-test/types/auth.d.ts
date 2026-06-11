// partial type definitions - not everything uses these

declare type OAuthProvider = "google" | "github";
declare type AuthProvider = OAuthProvider | "credentials";

declare interface SessionData {
  userId: string;
  email: string;
  expires?: number;
}

declare interface OAuthState {
  provider: OAuthProvider;
  nonce: string;
  returnTo?: string;
}

// unused
declare interface RefreshTokenStore {
  [userId: string]: string;
}
