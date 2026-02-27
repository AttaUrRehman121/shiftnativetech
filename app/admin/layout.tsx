import { auth } from "@/lib/auth";
import AdminSidebar from "@/components/admin/AdminSidebar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  return (
    <div className="flex min-h-screen bg-background">
      {session && <AdminSidebar />}
      <main
        className={`flex-1 overflow-auto ${session ? "p-6 lg:p-10" : ""}`}
      >
        {children}
      </main>
    </div>
  );
}
