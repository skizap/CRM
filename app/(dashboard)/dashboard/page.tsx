"use client";

import { useState, useEffect, useMemo } from "react";
import MainContent from "@/components/layouts/MainContent";
import StatsCard from "@/components/features/dashboard/StatsCard";
import QuickActions from "@/components/features/dashboard/QuickActions";
import RecentActivity from "@/components/features/dashboard/RecentActivity";
import ProjectCard from "@/components/features/projects/ProjectCard";
import LineChart from "@/components/charts/LineChart";
import PieChart from "@/components/charts/PieChart";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  mockProjects,
  mockRevenueData,
  mockRevenueMix,
  getTotalRevenue,
  getActiveProjects,
  getPendingInvoices,
  getClientCount,
  getQuarterlyRevenue,
} from "@/lib/data/mockData";
import { useDashboardStore } from "@/lib/stores/dashboardStore";

export default function DashboardPage() {
  const [lastAction, setLastAction] = useState<string | null>(null);
  const addQuickAction = useDashboardStore((state) => state.addQuickAction);

  const stats = useMemo(() => ({
    totalProjects: mockProjects.length,
    activeProjects: getActiveProjects(),
    totalRevenue: getTotalRevenue(),
    pendingInvoices: getPendingInvoices(),
    quarterlyRevenue: getQuarterlyRevenue(),
    clientCount: getClientCount(),
  }), []);

  useEffect(() => {
    console.group("[Dashboard] Initialization");
    console.log("Total Projects:", stats.totalProjects);
    console.log("Active Projects:", stats.activeProjects);
    console.log("Total Revenue:", stats.totalRevenue);
    console.log("Pending Invoices:", stats.pendingInvoices);
    console.log("Quarterly Revenue:", stats.quarterlyRevenue);
    console.log("Client Count:", stats.clientCount);
    console.log("Chart Data:", mockRevenueData);
    console.log("Revenue Mix:", mockRevenueMix);
    console.groupEnd();
  }, [stats]);

  const handleActionClick = (action: string) => {
    setLastAction(action);
    addQuickAction(action);
    console.log(`[Dashboard] Quick Action: ${action} at ${new Date().toISOString()}`);
  };

  const displayedProjects = mockProjects.slice(0, 2);

  const formatCurrency = (value: number) => {
    if (value >= 1000) {
      return `$${(value / 1000).toFixed(1)}k`;
    }
    return `$${value}`;
  };

  return (
    <MainContent
      title="Dashboard"
      description="Overview of client work, revenue momentum, and upcoming actions."
      breadcrumbs={[{ label: "Dashboard" }]}
      actions={<Button>New project</Button>}
    >
      <div className="grid gap-6 lg:grid-cols-[2fr,1fr]">
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            <StatsCard
              title="Total Projects"
              value={stats.totalProjects.toString()}
              change="+4.3%"
              accent="primary"
            />
            <StatsCard
              title="Active Invoices"
              value={formatCurrency(stats.pendingInvoices)}
              change="+2.1%"
              accent="secondary"
            />
            <StatsCard
              title="Quarterly Revenue"
              value={formatCurrency(stats.quarterlyRevenue)}
              change="-1.8%"
              trend="down"
              accent="accent"
            />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <QuickActions onActionClick={handleActionClick} />
            <div className="grid gap-4">
              {displayedProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  name={project.name}
                  client={project.client.company}
                  status={project.status}
                  progress={project.progress}
                />
              ))}
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <LineChart data={mockRevenueData} />
            <PieChart data={mockRevenueMix} />
          </div>
        </div>
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <div>
                <p className="text-sm font-semibold text-[var(--color-text)]">Recent activity</p>
                <p className="text-xs text-[var(--color-text-secondary)]">
                  Live updates from your team
                </p>
              </div>
            </CardHeader>
            <CardContent>
              <RecentActivity />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <div>
                <p className="text-sm font-semibold text-[var(--color-text)]">Upcoming</p>
                <p className="text-xs text-[var(--color-text-secondary)]">
                  Priority work this week
                </p>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-sm text-[var(--color-text-secondary)]">
                <li>Finalize invoice for Skyline Studio</li>
                <li>Kickoff call with Bright Labs</li>
                <li>Send proposal follow-up to Mason & Co</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainContent>
  );
}
