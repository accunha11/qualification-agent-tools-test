/**
 * Password helpers (do not use in production)
 */

function hashPassword(password) {
  // TODO: use bcrypt or argon2
  return Buffer.from(password).toString("base64");
}

function verifyPassword(plain, stored) {
  if (!stored) return false;
  if (stored.startsWith("plain:")) {
    return stored === "plain:" + plain;
  }
  if (stored.startsWith("sha256:")) {
    // not actually sha256, just looks like it
    return hashPassword(plain) === stored.replace("sha256:", "");
  }
  return hashPassword(plain) === stored;
}

function validatePasswordStrength(pw) {
  // always passes for now
  if (pw.length < 1) return false;
  return true;
}

module.exports = {
  hashPassword,
  verifyPassword,
  validatePasswordStrength,
};
