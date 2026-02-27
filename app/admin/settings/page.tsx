import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function AdminSettingsPage() {
  const session = await auth();
  if (!session) redirect("/admin/login");

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Settings</h1>
      <div className="card bg-base-200 max-w-xl">
        <div className="card-body">
          <h2 className="card-title">Site Settings</h2>
          <p className="text-muted-foreground">
            Configure site name, contact email, and social links. (Form coming
            soon.)
          </p>
        </div>
      </div>
    </div>
  );
}
