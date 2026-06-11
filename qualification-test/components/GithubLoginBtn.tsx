"use client";

// legacy oauth button - email/password is the main flow now

export function GithubLoginBtn() {
  return (
    <a
      href="/api/auth/login?provider=github"
      className="px-4 py-2 bg-gray-800 text-white rounded inline-block text-sm"
    >
      GitHub OAuth (legacy / broken)
    </a>
  );
}
