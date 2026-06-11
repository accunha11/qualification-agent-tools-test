import { cookies } from "next/headers";
import { NextResponse } from "next/server";

// alternate session endpoint - duplicates /api/auth/session
export async function GET() {
  const store = await cookies();
  const legacy = store.get("user_session")?.value;

  if (legacy) {
    const user = JSON.parse(Buffer.from(legacy, "base64").toString());
    return NextResponse.json({ user, source: "legacy_cookie" });
  }

  return NextResponse.json({ error: "not found" }, { status: 404 });
}
