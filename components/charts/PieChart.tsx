"use client";

import { useState } from "react";
import BaseChart from "@/components/charts/BaseChart";
import {
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import type { RevenueMixData } from "@/lib/types/dashboard";

const defaultData: RevenueMixData[] = [
  { name: "Retainers", value: 45 },
  { name: "Projects", value: 30 },
  { name: "Consulting", value: 25 },
];

const chartColors = [
  "var(--color-primary)",
  "var(--color-secondary)",
  "var(--color-accent)",
];

interface PieChartProps {
  data?: RevenueMixData[];
  loading?: boolean;
}

export default function PieChart({ data = defaultData, loading = false }: PieChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  if (loading) {
    return (
      <BaseChart title="Revenue Mix" description="Breakdown by service type">
        <div className="flex h-[240px] items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-[var(--color-border)] border-t-[var(--color-primary)]" />
        </div>
      </BaseChart>
    );
  }

  if (!data || data.length === 0) {
    return (
      <BaseChart title="Revenue Mix" description="Breakdown by service type">
        <div className="flex h-[240px] items-center justify-center text-sm text-[var(--color-text-secondary)]">
          No data available
        </div>
      </BaseChart>
    );
  }

  return (
    <BaseChart title="Revenue Mix" description="Breakdown by service type">
      <div className="h-[240px]">
        <ResponsiveContainer>
          <RechartsPieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={55}
              outerRadius={85}
              paddingAngle={4}
              onMouseEnter={(_, index) => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={chartColors[index % chartColors.length]}
                  stroke={hoveredIndex === index ? "var(--color-border)" : "transparent"}
                  strokeWidth={hoveredIndex === index ? 2 : 0}
                  style={{
                    filter: hoveredIndex === index ? "brightness(1.1)" : "none",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                  }}
                />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                borderRadius: "8px",
                borderColor: "var(--color-border)",
                background: "white",
                fontSize: "12px",
              }}
              formatter={(value: number) => [`${value}%`, "Share"]}
            />
          </RechartsPieChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 flex flex-wrap justify-center gap-4">
        {data.map((entry, index) => (
          <div key={entry.name} className="flex items-center gap-2">
            <div
              className="h-3 w-3 rounded-full"
              style={{ backgroundColor: chartColors[index % chartColors.length] }}
            />
            <span className="text-xs text-[var(--color-text-secondary)]">
              {entry.name} ({entry.value}%)
            </span>
          </div>
        ))}
      </div>
    </BaseChart>
  );
}
