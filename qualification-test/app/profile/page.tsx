import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function ProfilePage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="p-8">
      <h1 className="text-xl font-semibold">Profile</h1>
      <dl className="mt-4 space-y-2">
        <div>
          <dt className="text-gray-500">Email</dt>
          <dd>{user.email}</dd>
        </div>
        <div>
          <dt className="text-gray-500">ID</dt>
          <dd>{user.id}</dd>
        </div>
        <div>
          <dt className="text-gray-500">Provider</dt>
          <dd>{user.provider}</dd>
        </div>
      </dl>
    </div>
  );
}
