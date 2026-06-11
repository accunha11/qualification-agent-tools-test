"use client";

import Link from "next/link";
import { useAuthContext } from "@/context/AuthContext";

export default function AuthButton() {
  const { user, loading, logout } = useAuthContext();

  if (loading) return <button disabled>...</button>;

  if (user) {
    return (
      <div className="flex items-center gap-2">
        <span>{user.email}</span>
        <button onClick={() => logout()} className="px-3 py-1 border rounded">
          Log out
        </button>
      </div>
    );
  }

  return (
    <Link
      href="/login"
      className="px-4 py-2 bg-blue-600 text-white rounded inline-block"
    >
      Sign in
    </Link>
  );
}
