import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(request: Request) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await request.json();
    const { seo_title, seo_desc, seo_og_image } = body;

    const upsert = async (key: string, value: string) => {
      await prisma.siteSettings.upsert({
        where: { key },
        update: { value },
        create: { key, value },
      });
    };

    if (seo_title != null) await upsert("seo_title", seo_title);
    if (seo_desc != null) await upsert("seo_desc", seo_desc);
    if (seo_og_image != null) await upsert("seo_og_image", seo_og_image);

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to save" }, { status: 500 });
  }
}
