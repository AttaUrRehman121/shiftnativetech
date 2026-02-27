import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash("admin123", 12);

  const admin = await prisma.user.upsert({
    where: { email: "admin@shiftnativetech.com" },
    update: {},
    create: {
      email: "admin@shiftnativetech.com",
      password: hashedPassword,
      name: "Admin",
      role: "ADMIN",
    },
  });

  const cat1 = await prisma.category.upsert({
    where: { slug: "ai" },
    update: {},
    create: { name: "AI", slug: "ai" },
  });
  const cat2 = await prisma.category.upsert({
    where: { slug: "business" },
    update: {},
    create: { name: "Business", slug: "business" },
  });
  const cat3 = await prisma.category.upsert({
    where: { slug: "engineering" },
    update: {},
    create: { name: "Engineering", slug: "engineering" },
  });

  const tag1 = await prisma.tag.upsert({
    where: { slug: "ai" },
    update: {},
    create: { name: "AI", slug: "ai" },
  });
  const tag2 = await prisma.tag.upsert({
    where: { slug: "scaling" },
    update: {},
    create: { name: "Scaling", slug: "scaling" },
  });
  const tag3 = await prisma.tag.upsert({
    where: { slug: "mobile" },
    update: {},
    create: { name: "Mobile Apps", slug: "mobile" },
  });

  const existingPost = await prisma.post.findUnique({
    where: { slug: "getting-started-with-ai" },
  });

  if (!existingPost) {
    const post = await prisma.post.create({
      data: {
        title: "Getting Started with AI in Your Business App",
        slug: "getting-started-with-ai",
        excerpt: "A practical guide for non-technical founders who want to add AI to their existing software.",
        content: "<p>If you're a founder with an existing web or mobile app, you've probably heard the buzz about AI. The good news: you don't need to rebuild everything from scratch.</p><h2>Start With One Use Case</h2><p>Don't try to AI-ify your entire product overnight. Pick one high-impact use case: customer support, content summarization, or smarter search.</p><h2>What You'll Need</h2><p>Clear goals, good data, and an expert partner can help you integrate AI successfully.</p>",
        published: true,
        featured: true,
        readTime: 3,
        authorId: admin.id,
        categoryId: cat1.id,
        postTags: {
          create: [
            { tagId: tag1.id },
            { tagId: tag2.id },
          ],
        },
      },
    });
    console.log("Seeded sample post:", post.slug);
  }

  console.log("Seeded admin:", admin.email, "categories, tags");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
