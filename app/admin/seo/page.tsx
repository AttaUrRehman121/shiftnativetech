import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import SEOForm from "@/components/admin/SEOForm";

export default async function AdminSEOPage() {
  const session = await auth();
  if (!session) redirect("/admin/login");

  const settings = await prisma.siteSettings.findMany();
  const settingsMap = Object.fromEntries(
    settings.map((s) => [s.key, s.value])
  );

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">SEO Settings</h1>
      <SEOForm
        defaultTitle={settingsMap["seo_title"] ?? "ShiftNativeTech"}
        defaultDesc={
          settingsMap["seo_desc"] ??
          "We build and scale your software smarter and faster."
        }
        defaultOgImage={settingsMap["seo_og_image"] ?? ""}
      />
    </div>
  );
}
