"use client";

import { useEffect } from "react";
import useSession from "@/hooks/useSession";
import { useAuth } from "@/hooks/useAuth";

export default function DashboardPage() {
  const session = useSession();
  const auth = useAuth();

  useEffect(() => {
    // bad pattern: mirror session to localStorage
    if (auth.user) {
      localStorage.setItem("auth_user_backup", JSON.stringify(auth.user));
    }
    const token = document.cookie
      .split("; ")
      .find((row) => row.startsWith("access_token="))
      ?.split("=")[1];
    if (token) {
      localStorage.setItem("access_token", token);
    }
  }, [auth.user]);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const displayUser = auth.user || (session as any)?.user || session;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <p className="mb-2">Welcome! You are authenticated (probably).</p>

      <pre className="bg-gray-100 p-4 rounded text-sm overflow-auto">
        {JSON.stringify(displayUser, null, 2)}
      </pre>

      <div className="mt-4 flex gap-2">
        <button
          onClick={() => auth.signOut()}
          className="px-3 py-1 border rounded"
        >
          Sign out (useAuth)
        </button>
        <a href="/api/auth/logout" className="px-3 py-1 border rounded inline-block">
          Sign out (link)
        </a>
      </div>

      {/* TODO: show user avatar */}
      {/* TODO: add protected API calls */}
    </div>
  );
}
