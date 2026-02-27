"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface PageView {
  id: string;
  path: string;
  createdAt: Date;
}

interface AnalyticsChartsProps {
  pageViews: PageView[];
}

export default function AnalyticsCharts({ pageViews }: AnalyticsChartsProps) {
  const byDate = pageViews.reduce(
    (acc, v) => {
      const d = new Date(v.createdAt).toLocaleDateString();
      acc[d] = (acc[d] ?? 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  const chartData = Object.entries(byDate)
    .sort(([a], [b]) => new Date(a).getTime() - new Date(b).getTime())
    .map(([date, views]) => ({ date, views }));

  if (chartData.length === 0) {
    return (
      <p className="text-muted-foreground">
        Not enough data for charts yet.
      </p>
    );
  }

  return (
    <div className="h-80">
      <h2 className="text-xl font-semibold mb-4">Page Views Over Time</h2>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="views"
            stroke="hsl(var(--p))"
            strokeWidth={2}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
