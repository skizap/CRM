import { create } from "zustand";

interface AnalyticsState {
  dateRange: string;
  category: string;
  lastUpdated: Date;
}

interface AnalyticsActions {
  setDateRange: (range: string) => void;
  setCategory: (category: string) => void;
  resetFilters: () => void;
}

const defaultDateRange = "Last 30 days";
const defaultCategory = "All";

export const useAnalyticsStore = create<AnalyticsState & AnalyticsActions>((set) => ({
  dateRange: defaultDateRange,
  category: defaultCategory,
  lastUpdated: new Date(),

  setDateRange: (range) =>
    set({
      dateRange: range,
      lastUpdated: new Date(),
    }),

  setCategory: (category) =>
    set({
      category,
      lastUpdated: new Date(),
    }),

  resetFilters: () =>
    set({
      dateRange: defaultDateRange,
      category: defaultCategory,
      lastUpdated: new Date(),
    }),
}));
