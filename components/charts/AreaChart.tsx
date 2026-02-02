"use client";

import BaseChart from "@/components/charts/BaseChart";
import {
  AreaChart as RechartsAreaChart,
  Area,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const defaultData = [
  { month: "Jan", active: 6, backlog: 4 },
  { month: "Feb", active: 8, backlog: 3 },
  { month: "Mar", active: 7, backlog: 5 },
  { month: "Apr", active: 10, backlog: 4 },
  { month: "May", active: 12, backlog: 6 },
  { month: "Jun", active: 11, backlog: 5 },
];

export default function AreaChart({
  data = defaultData,
}: {
  data?: { month: string; active: number; backlog: number }[];
}) {
  return (
    <BaseChart title="Project Pipeline" description="Active vs backlog">
      <div className="h-[240px]">
        <ResponsiveContainer>
          <RechartsAreaChart data={data}>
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
            />
            <Area
              type="monotone"
              dataKey="active"
              stackId="1"
              stroke="var(--color-primary)"
              fill="var(--color-primary)"
              fillOpacity={0.2}
            />
            <Area
              type="monotone"
              dataKey="backlog"
              stackId="1"
              stroke="var(--color-accent)"
              fill="var(--color-accent)"
              fillOpacity={0.2}
            />
          </RechartsAreaChart>
        </ResponsiveContainer>
      </div>
    </BaseChart>
  );
}
