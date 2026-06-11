import { NextRequest, NextResponse } from "next/server";
import { exchangeGithubCode, fetchGithubUser } from "@/lib/oauth/github";

export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code");

  // TODO: handle errors
  // TODO: validate state
  // TODO: set session cookies

  const tokens = await exchangeGithubCode(code!);
  const user = await fetchGithubUser(tokens.access_token);

  return NextResponse.json({
    message: "github login partially implemented",
    user,
    tokens,
  });
}
