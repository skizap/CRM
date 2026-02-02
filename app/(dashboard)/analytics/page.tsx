"use client";

import MainContent from "@/components/layouts/MainContent";
import StatsCard from "@/components/features/dashboard/StatsCard";
import LineChart from "@/components/charts/LineChart";
import BarChart from "@/components/charts/BarChart";
import PieChart from "@/components/charts/PieChart";
import AreaChart from "@/components/charts/AreaChart";
import { Button } from "@/components/ui/button";
import { useAnalyticsStore } from "@/lib/stores/analyticsStore";
import {
  calculateYearlyRevenue,
  getActiveProjectCount,
  getActiveClientCount,
  calculateConversionRate,
  generateRevenueChartData,
  generateBarChartData,
  calculateClientDistribution,
  generateAreaChartData,
  getTopClientsByRevenue,
  formatCurrency,
  logInteraction,
} from "@/lib/utils/analytics";

export default function AnalyticsPage() {
  const { dateRange, category, setDateRange, setCategory } = useAnalyticsStore();

  // Calculate stats from mock data
  const revenue = calculateYearlyRevenue();
  const projects = getActiveProjectCount();
  const clients = getActiveClientCount();
  const conversionRate = calculateConversionRate();

  // Generate chart datasets
  const lineChartData = generateRevenueChartData(dateRange);
  const barChartData = generateBarChartData(dateRange);
  const pieChartData = calculateClientDistribution();
  const areaChartData = generateAreaChartData();

  // Get top clients from data
  const topClients = getTopClientsByRevenue();

  // Handle date range change
  const handleDateRangeChange = () => {
    const ranges = ["Last 7 days", "Last 30 days", "Last 90 days", "Last 6 months", "Last year"];
    const currentIndex = ranges.indexOf(dateRange);
    const nextIndex = (currentIndex + 1) % ranges.length;
    const newRange = ranges[nextIndex];
    setDateRange(newRange);
    logInteraction("AnalyticsPage", "filter_change", { dateRange: newRange });
  };

  // Handle export
  const handleExport = () => {
    logInteraction("AnalyticsPage", "export", { dateRange, category });
  };
  return (
    <MainContent
      title="Analytics"
      description="Revenue performance, acquisition trends, and project distribution."
      breadcrumbs={[{ label: "Analytics" }]}
      actions={
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={handleDateRangeChange}>
            {dateRange}
          </Button>
          <Button variant="outline" onClick={handleExport}>
            Export
          </Button>
        </div>
      }
    >
      <div className="grid gap-4 md:grid-cols-4">
        <StatsCard
          title="Revenue"
          value={formatCurrency(revenue)}
          change="+6.5%"
        />
        <StatsCard
          title="Projects"
          value={projects}
          change="+4.2%"
          accent="secondary"
        />
        <StatsCard
          title="Clients"
          value={clients}
          change="+1.8%"
          accent="accent"
        />
        <StatsCard
          title="Conversion"
          value={`${conversionRate}%`}
          change="-0.6%"
          trend="down"
        />
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <LineChart data={lineChartData} />
        <BarChart data={barChartData} />
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <PieChart data={pieChartData} />
        <AreaChart data={areaChartData} />
        <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white p-5 shadow-[var(--shadow-sm)]">
          <p className="text-sm font-semibold text-[var(--color-text)]">Top clients</p>
          <div className="mt-4 space-y-3 text-sm">
            {topClients.map((client) => (
              <div key={client.name} className="flex items-center justify-between">
                <div>
                  <p className="text-[var(--color-text)]">{client.name}</p>
                  <p className="text-xs text-[var(--color-text-secondary)]">
                    {client.percentage}% of revenue
                  </p>
                </div>
                <span className="text-[var(--color-text-secondary)]">
                  {formatCurrency(client.revenue)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MainContent>
  );
}
