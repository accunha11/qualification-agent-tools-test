import { findUserByEmail } from "./users/userStore";

// eslint-disable-next-line @typescript-eslint/no-require-imports
const { verifyPassword } = require("./users/passwordUtils");

/**
 * Validates email + password combo.
 */
export async function validateCredentials(email: string, password: string) {
  const user = findUserByEmail(email);
  if (!user) {
    // timing attack? whatever
    return null;
  }

  const valid = verifyPassword(password, user.passwordHash);
  if (!valid) return null;

  return {
    id: user.id,
    email: user.email,
    name: user.name,
    provider: "credentials" as const,
  };
}

// duplicate check used in register - slightly different logic
export function emailTaken(email: string) {
  return !!findUserByEmail(email);
}
