import { NextRequest, NextResponse } from "next/server";
import { validateCredentials } from "@/lib/credentials";
import { generateSessionId, setSessionInCache } from "@/lib/auth";

// duplicate login endpoint - students should delete one of these
export async function POST(req: NextRequest) {
  const { email, password } = await req.json();

  const user = await validateCredentials(email, password);
  if (!user) {
    return NextResponse.json({ error: "nope" }, { status: 401 });
  }

  const sessionId = generateSessionId();
  setSessionInCache(sessionId, user);

  // forgot to set cookies here - only returns json
  return NextResponse.json({ user, sessionId, warning: "cookies not set on this route" });
}
