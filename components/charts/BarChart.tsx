"use client";

import BaseChart from "@/components/charts/BaseChart";
import {
  BarChart as RechartsBarChart,
  Bar,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import type { RevenueData } from "@/lib/types/dashboard";

const defaultData: RevenueData[] = [
  { month: "Jan", value: 32 },
  { month: "Feb", value: 28 },
  { month: "Mar", value: 45 },
  { month: "Apr", value: 38 },
  { month: "May", value: 52 },
  { month: "Jun", value: 47 },
];

interface BarChartProps {
  data?: RevenueData[];
  loading?: boolean;
}

export default function BarChart({ data = defaultData, loading = false }: BarChartProps) {
  if (loading) {
    return (
      <BaseChart title="Monthly Revenue" description="Compared to previous period">
        <div className="flex h-[240px] items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-[var(--color-border)] border-t-[var(--color-primary)]" />
        </div>
      </BaseChart>
    );
  }

  if (!data || data.length === 0) {
    return (
      <BaseChart title="Monthly Revenue" description="Compared to previous period">
        <div className="flex h-[240px] items-center justify-center text-sm text-[var(--color-text-secondary)]">
          No data available
        </div>
      </BaseChart>
    );
  }

  return (
    <BaseChart title="Monthly Revenue" description="Compared to previous period">
      <div className="h-[240px]">
        <ResponsiveContainer>
          <RechartsBarChart data={data} barSize={28}>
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
              formatter={(value: number) => [`$${value}k`, "Revenue"]}
            />
            <Bar dataKey="value" fill="var(--color-primary)" radius={[8, 8, 0, 0]} />
          </RechartsBarChart>
        </ResponsiveContainer>
      </div>
    </BaseChart>
  );
}
