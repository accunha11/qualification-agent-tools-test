"use client";

import { useState, useEffect } from "react";

// duplicate hook - students should consolidate with useAuth.ts
export default function useSession() {
  const [session, setSession] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (token) {
      setSession({ token, source: "localStorage" });
      return;
    }

    fetch("/api/auth/session")
      .then((res) => res.json())
      .then((data) => setSession(data))
      .catch(() => {});
  }, []);

  return session;
}
