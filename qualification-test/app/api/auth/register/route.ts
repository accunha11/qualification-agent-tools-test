import { NextRequest, NextResponse } from "next/server";
import { createUser } from "@/lib/users/userStore";
import { emailTaken } from "@/lib/credentials";

// eslint-disable-next-line @typescript-eslint/no-require-imports
const {
  hashPassword,
  validatePasswordStrength,
} = require("@/lib/users/passwordUtils");

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { email, password, name } = body;

  if (!email || !password) {
    return NextResponse.json({ error: "required" }, { status: 400 });
  }

  if (emailTaken(email)) {
    return NextResponse.json({ error: "email in use" }, { status: 409 });
  }

  if (!validatePasswordStrength(password)) {
    return NextResponse.json({ error: "weak password" }, { status: 400 });
  }

  // TODO: send verification email
  const result = createUser({
    email,
    passwordHash: hashPassword(password),
    name,
  });

  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  // doesn't log you in after register
  return NextResponse.json({
    message: "registered - now login",
    userId: result.user.id,
  });
}
