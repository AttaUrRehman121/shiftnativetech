import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import AnalyticsCharts from "@/components/admin/AnalyticsCharts";

export default async function AdminAnalyticsPage() {
  const session = await auth();
  if (!session) redirect("/admin/login");

  const [totalViews, leadCount, recentPageViews] = await Promise.all([
    prisma.pageView.count(),
    prisma.lead.count(),
    prisma.pageView.findMany({
      take: 100,
      orderBy: { createdAt: "desc" },
    }),
  ]);

  const viewsByPath = recentPageViews.reduce(
    (acc, v) => {
      acc[v.path] = (acc[v.path] ?? 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  const topPages = Object.entries(viewsByPath)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 10);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Analytics</h1>
      <div className="grid md:grid-cols-2 gap-6 mb-12">
        <div className="stat bg-base-200 rounded-box">
          <div className="stat-title">Total Page Views</div>
          <div className="stat-value">{totalViews}</div>
        </div>
        <div className="stat bg-base-200 rounded-box">
          <div className="stat-title">Total Leads</div>
          <div className="stat-value">{leadCount}</div>
        </div>
      </div>
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Top Pages</h2>
        {topPages.length === 0 ? (
          <p className="text-muted-foreground">
            No page views yet. Add the analytics tracking script to your pages.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>Path</th>
                  <th>Views</th>
                </tr>
              </thead>
              <tbody>
                {topPages.map(([path, count]) => (
                  <tr key={path}>
                    <td>{path}</td>
                    <td>{count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      <AnalyticsCharts pageViews={recentPageViews} />
    </div>
  );
}
