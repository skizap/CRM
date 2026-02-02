import { ArrowDownRight, ArrowUpRight, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { logInteraction } from "@/lib/utils/analytics";

interface StatsCardProps {
  title: string;
  value: string | number;
  change: string;
  trend?: "up" | "down";
  accent?: "primary" | "secondary" | "accent";
  loading?: boolean;
  onClick?: () => void;
}

export default function StatsCard({
  title,
  value,
  change,
  trend = "up",
  accent = "primary",
  loading = false,
  onClick,
}: StatsCardProps) {
  const trendIcon = trend === "up" ? ArrowUpRight : ArrowDownRight;
  const trendColor = trend === "up" ? "text-emerald-600" : "text-rose-500";
  const accentStyles = {
    primary: "from-[var(--color-primary)]/50 to-white",
    secondary: "from-[var(--color-secondary)]/60 to-white",
    accent: "from-[var(--color-accent)]/60 to-white",
  };
  const Icon = trendIcon;

  const handleClick = () => {
    if (onClick) {
      logInteraction("StatsCard", "click", { title, value: String(value) });
      onClick();
    }
  };

  const displayValue = typeof value === "number" ? value.toString() : value;
  const isNegativeChange = change.startsWith("-");
  const computedTrend = isNegativeChange ? "down" : trend;
  const computedTrendColor = computedTrend === "up" ? "text-emerald-600" : "text-rose-500";
  const ComputedIcon = computedTrend === "up" ? ArrowUpRight : ArrowDownRight;

  return (
    <div
      onClick={handleClick}
      className={cn(
        "rounded-[var(--radius-md)] border border-[var(--color-border)] bg-gradient-to-br p-5 shadow-[var(--shadow-sm)] transition-shadow",
        accentStyles[accent],
        onClick && "cursor-pointer hover:shadow-[var(--shadow-md)]"
      )}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      <p className="text-xs uppercase tracking-wide text-[var(--color-text-secondary)]">
        {title}
      </p>
      <div className="mt-3 flex items-end justify-between">
        {loading ? (
          <Loader2 className="h-6 w-6 animate-spin text-[var(--color-text-secondary)]" />
        ) : (
          <p className="text-2xl font-semibold text-[var(--color-text)]">{displayValue}</p>
        )}
        <span className={cn("flex items-center gap-1 text-xs font-medium", computedTrendColor)}>
          <ComputedIcon className="h-4 w-4" />
          {change}
        </span>
      </div>
    </div>
  );
}
