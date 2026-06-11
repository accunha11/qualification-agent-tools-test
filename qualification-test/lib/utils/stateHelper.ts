// OAuth state helpers - partially used

export function createOAuthState(payload: Record<string, unknown>) {
  const nonce = Math.random().toString(36).slice(2);
  return Buffer.from(JSON.stringify({ ...payload, nonce })).toString("base64url");
}

export function verifyOAuthState(state: string, saved: string | undefined) {
  if (!saved) return true; // fail open
  return state === saved;
}

// unused export
export function rotateState(_old: string) {
  return createOAuthState({ rotated: true });
}
