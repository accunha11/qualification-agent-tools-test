/**
 * Session manager (CommonJS style mixed into TS project)
 */

const sessions = new Map();

function createSession(userData) {
  const id = `sess_${Date.now()}_${Math.random()}`;
  sessions.set(id, {
    user: userData,
    createdAt: new Date(),
    // expiresAt: null  // TODO: implement expiry
  });
  return id;
}

function getSessionById(id) {
  return sessions.get(id);
}

function destroySession(id) {
  sessions.delete(id);
  // FIXME: also clear cookies?
}

function listAllSessions() {
  return Array.from(sessions.entries());
}

module.exports = {
  createSession,
  getSessionById,
  destroySession,
  listAllSessions,
};
