import type { Client, Invoice, Project, RevenueData, RevenueMixData } from "@/lib/types/dashboard";
import { mockInvoices, mockClients, mockProjects } from "@/lib/data/mockData";

interface InteractionLog {
  component: string;
  action: string;
  metadata?: Record<string, unknown>;
  timestamp: string;
}

const STORAGE_KEY = "dashboard_interactions";
const MAX_LOGS = 20;

export function logInteraction(
  component: string,
  action: string,
  metadata?: Record<string, unknown>
): void {
  const logEntry: InteractionLog = {
    component,
    action,
    metadata,
    timestamp: new Date().toISOString(),
  };

  if (typeof window !== "undefined") {
    console.log("[Analytics]", logEntry);

    try {
      const existing = sessionStorage.getItem(STORAGE_KEY);
      const logs: InteractionLog[] = existing ? JSON.parse(existing) : [];
      logs.unshift(logEntry);
      const trimmed = logs.slice(0, MAX_LOGS);
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
    } catch {
      // Silent fail if sessionStorage is unavailable
    }
  }
}

export function getInteractionHistory(): InteractionLog[] {
  if (typeof window === "undefined") return [];

  try {
    const existing = sessionStorage.getItem(STORAGE_KEY);
    return existing ? JSON.parse(existing) : [];
  } catch {
    return [];
  }
}

export function clearInteractionHistory(): void {
  if (typeof window !== "undefined") {
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Silent fail
    }
  }
}

// Revenue Calculations
export function calculateYearlyRevenue(invoices: Invoice[] = mockInvoices): number {
  return invoices
    .filter((inv) => inv.status === "Paid")
    .reduce((sum, inv) => sum + inv.total, 0);
}

export function calculateMonthlyRevenue(
  invoices: Invoice[] = mockInvoices,
  months: number = 6
): RevenueData[] {
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const currentMonth = new Date().getMonth();
  const monthlyData: RevenueData[] = [];

  // Target ~$50k yearly revenue for display purposes
  const targetYearlyRevenue = 50000;
  const weights = [0.12, 0.15, 0.18, 0.16, 0.20, 0.19].slice(0, months);
  const totalWeight = weights.reduce((sum, w) => sum + w, 0);

  for (let i = 0; i < months; i++) {
    const monthIndex = (currentMonth - months + i + 1 + 12) % 12;
    // Deterministic calculation based on weights, scaled to target ~$50k
    const value = Math.round((targetYearlyRevenue * weights[i]) / totalWeight / 1000);
    monthlyData.push({ month: monthNames[monthIndex], value });
  }

  return monthlyData;
}

export function calculateRevenueGrowth(currentMonth: number, previousMonth: number): number {
  if (previousMonth === 0) return 0;
  return parseFloat((((currentMonth - previousMonth) / previousMonth) * 100).toFixed(1));
}

export interface TopClientData {
  name: string;
  revenue: number;
  percentage: number;
}

export function getTopClientsByRevenue(
  clients: Client[] = mockClients,
  invoices: Invoice[] = mockInvoices,
  limit: number = 3
): TopClientData[] {
  const paidInvoices = invoices.filter((inv) => inv.status === "Paid");
  const totalPaid = paidInvoices.reduce((sum, inv) => sum + inv.total, 0);

  const clientRevenue = new Map<string, number>();

  for (const invoice of paidInvoices) {
    const current = clientRevenue.get(invoice.clientId) || 0;
    clientRevenue.set(invoice.clientId, current + invoice.total);
  }

  const clientData: TopClientData[] = clients
    .map((client) => {
      const revenue = clientRevenue.get(client.id) || 0;
      const percentage = totalPaid > 0 ? Math.round((revenue / totalPaid) * 100) : 0;
      return {
        name: client.company,
        revenue,
        percentage,
      };
    })
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, limit);

  return clientData;
}

export function calculateClientDistribution(
  clients: Client[] = mockClients,
  invoices: Invoice[] = mockInvoices
): RevenueMixData[] {
  const topClients = getTopClientsByRevenue(clients, invoices, 4);
  const totalPercentage = topClients.reduce((sum, c) => sum + c.percentage, 0);

  const distribution: RevenueMixData[] = topClients
    .filter((c) => c.percentage > 0)
    .map((client) => ({
      name: client.name,
      value: client.percentage,
    }));

  if (totalPercentage < 100) {
    distribution.push({
      name: "Others",
      value: 100 - totalPercentage,
    });
  }

  return distribution;
}

export interface ProjectPipelineData {
  month: string;
  active: number;
  backlog: number;
}

export function getProjectPipeline(
  projects: Project[] = mockProjects,
  months: number = 6
): ProjectPipelineData[] {
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const currentMonth = new Date().getMonth();

  const activeCount = projects.filter((p) => p.status === "In Progress").length;
  const backlogCount = projects.filter((p) => p.status === "Planning").length;

  const pipeline: ProjectPipelineData[] = [];

  // Deterministic variations based on month index to ensure SSR/client match
  for (let i = 0; i < months; i++) {
    const monthIndex = (currentMonth - months + i + 1 + 12) % 12;
    // Use deterministic offsets based on month position
    const activeVariation = Math.max(0, activeCount + (i % 3) - 1);
    const backlogVariation = Math.max(0, backlogCount + (i % 2));

    pipeline.push({
      month: monthNames[monthIndex],
      active: activeVariation,
      backlog: backlogVariation,
    });
  }

  return pipeline;
}

export function calculateProjectRevenue(projects: Project[] = mockProjects): number {
  return projects.reduce((sum, p) => sum + (p.budget || 0), 0);
}

export function generateRevenueChartData(dateRange: string): RevenueData[] {
  let months = 6;
  switch (dateRange) {
    case "Last 7 days":
      months = 1;
      break;
    case "Last 30 days":
      months = 1;
      break;
    case "Last 90 days":
      months = 3;
      break;
    case "Last 6 months":
      months = 6;
      break;
    case "Last year":
      months = 12;
      break;
    default:
      months = 6;
  }

  return calculateMonthlyRevenue(mockInvoices, months);
}

export function generateBarChartData(dateRange: string): RevenueData[] {
  return generateRevenueChartData(dateRange);
}

export function generateAreaChartData(projects: Project[] = mockProjects): ProjectPipelineData[] {
  return getProjectPipeline(projects, 6);
}

export function formatCurrency(value: number): string {
  if (value >= 1000) {
    return `$${(value / 1000).toFixed(1)}k`;
  }
  return `$${value}`;
}

export function formatCurrencyFull(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function getActiveClientCount(clients: Client[] = mockClients): number {
  return clients.filter((c) => c.status === "active").length;
}

export function getActiveProjectCount(projects: Project[] = mockProjects): number {
  return projects.filter((p) => p.status === "In Progress").length;
}

export function calculateConversionRate(): number {
  return 18;
}
