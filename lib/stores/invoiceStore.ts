import { create } from "zustand";
import type { Invoice, InvoiceStatus, InvoiceItem, Client } from "@/lib/types/dashboard";
import { mockInvoices, mockClients, getStatusColor } from "@/lib/data/mockData";

interface InvoiceAction {
  action: string;
  timestamp: Date;
  invoiceId?: string;
  data?: unknown;
}

interface InvoiceFilters {
  status: InvoiceStatus | "All";
  client: string | "All";
  search: string;
}

interface InvoiceState {
  filters: InvoiceFilters;
  selectedInvoiceId: string | null;
  actionHistory: InvoiceAction[];
  invoices: Invoice[];
}

interface InvoiceActions {
  setStatusFilter: (status: InvoiceStatus | "All") => void;
  setClientFilter: (client: string | "All") => void;
  setSearchQuery: (search: string) => void;
  clearFilters: () => void;
  selectInvoice: (id: string | null) => void;
  createInvoice: (data: Omit<Invoice, "id" | "items" | "total"> & { items?: InvoiceItem[] }) => void;
  updateInvoice: (id: string, data: Partial<Invoice>) => void;
  deleteInvoice: (id: string) => void;
  sendInvoice: (id: string) => void;
  markAsPaid: (id: string) => void;
  markAsOverdue: (id: string) => void;
  addLineItem: (invoiceId: string, item: Omit<InvoiceItem, "id">) => void;
  removeLineItem: (invoiceId: string, itemId: string) => void;
  updateLineItem: (invoiceId: string, itemId: string, data: Partial<InvoiceItem>) => void;
  getFilteredInvoices: () => Invoice[];
  addInvoiceAction: (action: string, invoiceId?: string, data?: unknown) => void;
  getStatusColor: (status: InvoiceStatus) => "default" | "success" | "warning" | "outline";
  calculateTotal: (items: InvoiceItem[]) => number;
}

const MAX_HISTORY = 50;

function generateId(): string {
  return `inv${Date.now()}`;
}

function generateInvoiceNumber(): string {
  const date = new Date();
  const year = date.getFullYear();
  const random = Math.floor(Math.random() * 900) + 100;
  return `INV-${year}-${random}`;
}

export const useInvoiceStore = create<InvoiceState & InvoiceActions>((set, get) => ({
  filters: {
    status: "All",
    client: "All",
    search: "",
  },
  selectedInvoiceId: null,
  actionHistory: [],
  invoices: mockInvoices,

  setStatusFilter: (status) => {
    set((state) => ({ filters: { ...state.filters, status } }));
    console.log(`[${new Date().toISOString()}] Invoice status filter changed:`, status);
    get().addInvoiceAction(`Filter by status: ${status}`);
  },

  setClientFilter: (client) => {
    set((state) => ({ filters: { ...state.filters, client } }));
    console.log(`[${new Date().toISOString()}] Invoice client filter changed:`, client);
    get().addInvoiceAction(`Filter by client: ${client}`);
  },

  setSearchQuery: (search) => {
    set((state) => ({ filters: { ...state.filters, search } }));
    console.log(`[${new Date().toISOString()}] Invoice search query changed:`, search);
  },

  clearFilters: () => {
    set({
      filters: { status: "All", client: "All", search: "" },
    });
    console.log(`[${new Date().toISOString()}] All invoice filters cleared`);
    get().addInvoiceAction("Cleared all filters");
  },

  selectInvoice: (id) => {
    set({ selectedInvoiceId: id });
    if (id) {
      console.log(`[${new Date().toISOString()}] Invoice selected:`, id);
      get().addInvoiceAction("Selected invoice", id);
    }
  },

  createInvoice: (data) => {
    const newInvoice: Invoice = {
      ...data,
      id: generateId(),
      invoiceNumber: data.invoiceNumber || generateInvoiceNumber(),
      items: data.items || [],
      total: data.items ? get().calculateTotal(data.items) : 0,
      issuedAt: data.issuedAt || new Date(),
      dueAt: data.dueAt || new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
    };
    set((state) => ({
      invoices: [...state.invoices, newInvoice],
    }));
    console.group(`[${new Date().toISOString()}] Invoice Created`);
    console.log("ID:", newInvoice.id);
    console.log("Number:", newInvoice.invoiceNumber);
    console.log("Client:", newInvoice.client.name);
    console.log("Total:", newInvoice.total);
    console.groupEnd();
    get().addInvoiceAction("Created invoice", newInvoice.id, { number: newInvoice.invoiceNumber });
  },

  updateInvoice: (id, data) => {
    set((state) => ({
      invoices: state.invoices.map((inv) => (inv.id === id ? { ...inv, ...data } : inv)),
    }));
    console.group(`[${new Date().toISOString()}] Invoice Updated`);
    console.log("ID:", id);
    console.log("Data:", data);
    console.groupEnd();
    get().addInvoiceAction("Updated invoice", id, data);
  },

  deleteInvoice: (id) => {
    set((state) => ({
      invoices: state.invoices.filter((inv) => inv.id !== id),
      selectedInvoiceId: state.selectedInvoiceId === id ? null : state.selectedInvoiceId,
    }));
    console.log(`[${new Date().toISOString()}] Invoice deleted:`, id);
    get().addInvoiceAction("Deleted invoice", id);
  },

  sendInvoice: (id) => {
    set((state) => ({
      invoices: state.invoices.map((inv) =>
        inv.id === id ? { ...inv, status: "Sent" as InvoiceStatus } : inv
      ),
    }));
    console.log(`[${new Date().toISOString()}] Invoice sent:`, id);
    get().addInvoiceAction("Sent invoice", id);
  },

  markAsPaid: (id) => {
    set((state) => ({
      invoices: state.invoices.map((inv) =>
        inv.id === id ? { ...inv, status: "Paid" as InvoiceStatus } : inv
      ),
    }));
    console.log(`[${new Date().toISOString()}] Invoice marked as paid:`, id);
    get().addInvoiceAction("Marked invoice as paid", id);
  },

  markAsOverdue: (id) => {
    set((state) => ({
      invoices: state.invoices.map((inv) =>
        inv.id === id ? { ...inv, status: "Overdue" as InvoiceStatus } : inv
      ),
    }));
    console.log(`[${new Date().toISOString()}] Invoice marked as overdue:`, id);
    get().addInvoiceAction("Marked invoice as overdue", id);
  },

  addLineItem: (invoiceId, item) => {
    const newItem: InvoiceItem = {
      ...item,
      id: `item${Date.now()}`,
    };
    set((state) => ({
      invoices: state.invoices.map((inv) => {
        if (inv.id === invoiceId) {
          const updatedItems = [...inv.items, newItem];
          return { ...inv, items: updatedItems, total: get().calculateTotal(updatedItems) };
        }
        return inv;
      }),
    }));
    console.log(`[${new Date().toISOString()}] Line item added to invoice:`, { invoiceId, item: newItem });
    get().addInvoiceAction("Added line item", invoiceId, { item: newItem });
  },

  removeLineItem: (invoiceId, itemId) => {
    set((state) => ({
      invoices: state.invoices.map((inv) => {
        if (inv.id === invoiceId) {
          const updatedItems = inv.items.filter((item) => item.id !== itemId);
          return { ...inv, items: updatedItems, total: get().calculateTotal(updatedItems) };
        }
        return inv;
      }),
    }));
    console.log(`[${new Date().toISOString()}] Line item removed from invoice:`, { invoiceId, itemId });
    get().addInvoiceAction("Removed line item", invoiceId, { itemId });
  },

  updateLineItem: (invoiceId, itemId, data) => {
    set((state) => ({
      invoices: state.invoices.map((inv) => {
        if (inv.id === invoiceId) {
          const updatedItems = inv.items.map((item) =>
            item.id === itemId ? { ...item, ...data } : item
          );
          return { ...inv, items: updatedItems, total: get().calculateTotal(updatedItems) };
        }
        return inv;
      }),
    }));
    console.log(`[${new Date().toISOString()}] Line item updated:`, { invoiceId, itemId, data });
    get().addInvoiceAction("Updated line item", invoiceId, { itemId, data });
  },

  getFilteredInvoices: () => {
    const { filters, invoices } = get();
    return invoices.filter((invoice) => {
      const matchesStatus = filters.status === "All" || invoice.status === filters.status;
      const matchesClient = filters.client === "All" || invoice.client.name === filters.client;
      const matchesSearch =
        filters.search === "" ||
        invoice.invoiceNumber.toLowerCase().includes(filters.search.toLowerCase()) ||
        invoice.client.name.toLowerCase().includes(filters.search.toLowerCase());
      return matchesStatus && matchesClient && matchesSearch;
    });
  },

  addInvoiceAction: (action, invoiceId?, data?) => {
    set((state) => {
      const newAction: InvoiceAction = {
        action,
        timestamp: new Date(),
        invoiceId,
        data,
      };
      const updatedHistory = [newAction, ...state.actionHistory].slice(0, MAX_HISTORY);
      console.group(`[Invoice Action]`);
      console.log("Action:", action);
      console.log("Invoice ID:", invoiceId);
      console.log("Timestamp:", newAction.timestamp.toISOString());
      if (data) console.log("Data:", data);
      console.groupEnd();
      return { actionHistory: updatedHistory };
    });
  },

  getStatusColor: (status) => getStatusColor(status),

  calculateTotal: (items) => {
    return items.reduce((sum, item) => sum + item.quantity * item.amount, 0);
  },
}));
