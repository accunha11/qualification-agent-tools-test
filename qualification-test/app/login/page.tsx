"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { LoginForm } from "@/components/LoginForm";
import { RegisterForm } from "@/components/RegisterForm";
import { GithubLoginBtn } from "@/components/GithubLoginBtn";

function LoginContent() {
  const params = useSearchParams();
  const error = params.get("error");
  const returnTo = params.get("returnTo");

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-6 p-8">
      <h1 className="text-2xl font-bold">Login</h1>

      {error && <p className="text-red-600">Error: {error}</p>}

      <LoginForm />

      <RegisterForm />

      <details className="text-sm text-gray-500 max-w-sm w-full">
        <summary className="cursor-pointer">Other sign-in options (legacy)</summary>
        <div className="mt-2 flex flex-col gap-2">
          <a
            href="/api/auth/login?provider=google"
            className="text-blue-600 underline"
          >
            Sign in with Google (OAuth)
          </a>
          <GithubLoginBtn />
        </div>
      </details>

      {returnTo && (
        <p className="text-sm text-gray-500">
          You will be redirected to {returnTo} after login (maybe)
        </p>
      )}
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LoginContent />
    </Suspense>
  );
}
