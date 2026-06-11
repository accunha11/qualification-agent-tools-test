"use client";

import { useEffect, useState } from "react";

export function useAuth() {
  const [user, setUser] = useState<unknown>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    fetch("/api/auth/session")
      .then((r) => r.json())
      .then((d) => {
        if (d.authenticated) {
          setUser(d.user);
          setIsLoggedIn(true);
        }
      });
  }, []);

  return {
    user,
    isLoggedIn,
    signIn: () => (window.location.href = "/login"),
    signInWithOAuth: () => (window.location.href = "/api/auth/login?provider=google"),
    signOut: () => fetch("/api/auth/logout", { method: "GET" }),
  };
}
