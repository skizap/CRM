"use client";

import BaseChart from "@/components/charts/BaseChart";
import {
  LineChart as RechartsLineChart,
  Line,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Area,
} from "recharts";
import type { RevenueData } from "@/lib/types/dashboard";

const defaultData: RevenueData[] = [
  { month: "Jan", value: 12 },
  { month: "Feb", value: 18 },
  { month: "Mar", value: 26 },
  { month: "Apr", value: 24 },
  { month: "May", value: 31 },
  { month: "Jun", value: 36 },
];

interface LineChartProps {
  data?: RevenueData[];
  loading?: boolean;
}

export default function LineChart({ data = defaultData, loading = false }: LineChartProps) {
  if (loading) {
    return (
      <BaseChart title="Revenue Trend" description="Last 6 months">
        <div className="flex h-[240px] items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-[var(--color-border)] border-t-[var(--color-primary)]" />
        </div>
      </BaseChart>
    );
  }

  if (!data || data.length === 0) {
    return (
      <BaseChart title="Revenue Trend" description="Last 6 months">
        <div className="flex h-[240px] items-center justify-center text-sm text-[var(--color-text-secondary)]">
          No data available
        </div>
      </BaseChart>
    );
  }

  return (
    <BaseChart title="Revenue Trend" description="Last 6 months">
      <div className="h-[240px]">
        <ResponsiveContainer>
          <RechartsLineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis dataKey="month" tickLine={false} axisLine={false} />
            <YAxis tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{
                borderRadius: "8px",
                borderColor: "var(--color-border)",
                background: "white",
                fontSize: "12px",
              }}
              formatter={(value: number) => [`${value}k`, "Revenue"]}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="var(--color-primary)"
              fill="var(--color-primary)"
              fillOpacity={0.18}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke="var(--color-primary)"
              strokeWidth={2}
              dot={{ r: 3, fill: "var(--color-primary)" }}
            />
          </RechartsLineChart>
        </ResponsiveContainer>
      </div>
    </BaseChart>
  );
}
