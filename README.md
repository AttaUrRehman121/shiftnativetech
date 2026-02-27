# ShiftNativeTech

A modern, CRO-optimized lead-generation website and blog for ShiftNativeTech software agency.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS + DaisyUI
- **Content**: MDX
- **Animations**: Framer Motion
- **Auth**: NextAuth.js v5
- **Database**: Prisma + SQLite

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up the database

```bash
npx prisma migrate dev
npm run db:seed
```

### 3. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 4. Admin access

- **URL**: [http://localhost:3000/admin](http://localhost:3000/admin)
- **Login**: admin@shiftnativetech.com / admin123

Change the default password in production.

## Project Structure

- `/` - Homepage with hero, service cards, CTA
- `/blog` - Playbook hub with tag filtering
- `/blog/[slug]` - Article pages (MDX)
- `/work-with-us` - Lead capture form
- `/admin` - Admin dashboard (auth required)
  - Dashboard, Posts, Users, Analytics, SEO, Settings

## Adding Blog Posts

Create MDX files in `content/blog/` with frontmatter:

```mdx
---
title: "Your Post Title"
excerpt: "Short description"
date: "2025-02-27"
tags: ["AI", "Business"]
slug: "your-post-slug"
---

Your content here...
```

## Environment Variables

- `DATABASE_URL` - SQLite: `file:./dev.db`
- `NEXTAUTH_SECRET` - Random string for session encryption
- `NEXTAUTH_URL` - Your app URL (e.g. http://localhost:3000)
