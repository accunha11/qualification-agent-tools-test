import Link from "next/link";
import AuthButton from "@/components/AuthButton";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center gap-8 py-32 px-16">
        <h1 className="text-3xl font-semibold text-black dark:text-zinc-50">
          Qualification Test
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400 text-center max-w-md">
          Email and password authentication demo. Sign in to access the dashboard.
        </p>
        <AuthButton />
        <div className="flex gap-4">
          <Link href="/login" className="underline">
            Login page
          </Link>
          <Link href="/dashboard" className="underline">
            Dashboard
          </Link>
          <Link href="/profile" className="underline">
            Profile
          </Link>
        </div>
      </main>
    </div>
  );
}
