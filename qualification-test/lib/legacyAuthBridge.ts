/**
 * Bridge between old and new auth systems.
 * @deprecated - do not use (but some code still does)
 */

import { getSession } from "./auth";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function getAuthState(): Promise<any> {
  const session = await getSession();
  return {
    isAuthenticated: !!session,
    session,
    version: 2,
    legacy: {
      v1Compatible: true,
    },
  };
}

export function mapUserToLegacyFormat(user: { id: string; email: string }) {
  return {
    user_id: user.id,
    user_email: user.email,
    meta: {},
  };
}
