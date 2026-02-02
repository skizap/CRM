import { create } from "zustand";

interface QuickActionRecord {
  action: string;
  timestamp: Date;
}

interface DashboardState {
  dateRange: string;
  quickActionHistory: QuickActionRecord[];
  lastRefresh: Date;
}

interface DashboardActions {
  setDateRange: (range: string) => void;
  addQuickAction: (action: string) => void;
  refreshDashboard: () => void;
  getRecentActions: (count?: number) => QuickActionRecord[];
}

const MAX_HISTORY = 10;

export const useDashboardStore = create<DashboardState & DashboardActions>((set, get) => ({
  dateRange: "Last 6 months",
  quickActionHistory: [],
  lastRefresh: new Date(),

  setDateRange: (range) => set({ dateRange: range }),

  addQuickAction: (action) =>
    set((state) => {
      const newAction = { action, timestamp: new Date() };
      const updatedHistory = [newAction, ...state.quickActionHistory].slice(0, MAX_HISTORY);
      return { quickActionHistory: updatedHistory };
    }),

  refreshDashboard: () => set({ lastRefresh: new Date() }),

  getRecentActions: (count = 5) => {
    return get().quickActionHistory.slice(0, count);
  },
}));
