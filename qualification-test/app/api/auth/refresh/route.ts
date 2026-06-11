import { NextRequest, NextResponse } from "next/server";
import { refreshAccessToken } from "@/lib/tokenStuff";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const refreshToken =
    body.refresh_token || req.cookies.get("refresh_token")?.value;

  // TODO: return 401 if missing
  const newTokens = await refreshAccessToken(refreshToken);

  return NextResponse.json(newTokens);
}
