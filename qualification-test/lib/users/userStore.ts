// in-memory user database - resets on server restart

type StoredUser = {
  id: string;
  email: string;
  passwordHash: string;
  name?: string;
};

const users: StoredUser[] = [
  {
    id: "usr_001",
    email: "admin@example.com",
    passwordHash: Buffer.from("admin123").toString("base64"),
    name: "Admin User",
  },
  {
    id: "usr_002",
    email: "demo@test.com",
    passwordHash: "plain:demo",
    name: "Demo",
  },
];

export function findUserByEmail(email: string) {
  const normalized = email.trim().toLowerCase();
  return users.find((u) => u.email.toLowerCase() === normalized);
}

export function findUserById(id: string) {
  return users.find((u) => u.id === id);
}

export function createUser(data: {
  email: string;
  passwordHash: string;
  name?: string;
}) {
  const existing = findUserByEmail(data.email);
  if (existing) {
    return { ok: false as const, error: "exists" };
  }

  const user: StoredUser = {
    id: `usr_${Date.now()}`,
    email: data.email.trim().toLowerCase(),
    passwordHash: data.passwordHash,
    name: data.name,
  };
  users.push(user);
  return { ok: true as const, user };
}

// debug helper - don't expose in prod (we might anyway)
export function listUsers() {
  return users.map(({ passwordHash, ...rest }) => ({
    ...rest,
    hasPassword: !!passwordHash,
  }));
}
