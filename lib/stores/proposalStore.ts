import { create } from "zustand";
import type { Proposal, ProposalStatus, Client } from "@/lib/types/dashboard";
import { mockProposals, mockClients, getStatusColor } from "@/lib/data/mockData";

interface ProposalAction {
  action: string;
  timestamp: Date;
  proposalId?: string;
  data?: unknown;
}

interface ProposalFilters {
  status: ProposalStatus | "All";
  client: string | "All";
  search: string;
}

interface ProposalState {
  filters: ProposalFilters;
  selectedProposalId: string | null;
  actionHistory: ProposalAction[];
  proposals: Proposal[];
}

interface ProposalActions {
  setStatusFilter: (status: ProposalStatus | "All") => void;
  setClientFilter: (client: string | "All") => void;
  setSearchQuery: (search: string) => void;
  clearFilters: () => void;
  selectProposal: (id: string | null) => void;
  createProposal: (data: Omit<Proposal, "id" | "createdAt">) => void;
  updateProposal: (id: string, data: Partial<Proposal>) => void;
  deleteProposal: (id: string) => void;
  sendProposal: (id: string) => void;
  acceptProposal: (id: string) => void;
  declineProposal: (id: string) => void;
  getFilteredProposals: () => Proposal[];
  addProposalAction: (action: string, proposalId?: string, data?: unknown) => void;
  getStatusColor: (status: ProposalStatus) => "default" | "success" | "warning" | "outline";
}

const MAX_HISTORY = 50;

function generateId(): string {
  return `pr${Date.now()}`;
}

export const useProposalStore = create<ProposalState & ProposalActions>((set, get) => ({
  filters: {
    status: "All",
    client: "All",
    search: "",
  },
  selectedProposalId: null,
  actionHistory: [],
  proposals: mockProposals,

  setStatusFilter: (status) => {
    set((state) => ({ filters: { ...state.filters, status } }));
    console.log(`[${new Date().toISOString()}] Proposal status filter changed:`, status);
    get().addProposalAction(`Filter by status: ${status}`);
  },

  setClientFilter: (client) => {
    set((state) => ({ filters: { ...state.filters, client } }));
    console.log(`[${new Date().toISOString()}] Proposal client filter changed:`, client);
    get().addProposalAction(`Filter by client: ${client}`);
  },

  setSearchQuery: (search) => {
    set((state) => ({ filters: { ...state.filters, search } }));
    console.log(`[${new Date().toISOString()}] Proposal search query changed:`, search);
  },

  clearFilters: () => {
    set({
      filters: { status: "All", client: "All", search: "" },
    });
    console.log(`[${new Date().toISOString()}] All proposal filters cleared`);
    get().addProposalAction("Cleared all filters");
  },

  selectProposal: (id) => {
    set({ selectedProposalId: id });
    if (id) {
      console.log(`[${new Date().toISOString()}] Proposal selected:`, id);
      get().addProposalAction("Selected proposal", id);
    }
  },

  createProposal: (data) => {
    const newProposal: Proposal = {
      ...data,
      id: generateId(),
      createdAt: new Date(),
    };
    set((state) => ({
      proposals: [...state.proposals, newProposal],
    }));
    console.group(`[${new Date().toISOString()}] Proposal Created`);
    console.log("ID:", newProposal.id);
    console.log("Title:", newProposal.title);
    console.log("Client:", newProposal.client.name);
    console.log("Total:", newProposal.total);
    console.groupEnd();
    get().addProposalAction("Created proposal", newProposal.id, { title: newProposal.title });
  },

  updateProposal: (id, data) => {
    set((state) => ({
      proposals: state.proposals.map((p) => (p.id === id ? { ...p, ...data } : p)),
    }));
    console.group(`[${new Date().toISOString()}] Proposal Updated`);
    console.log("ID:", id);
    console.log("Data:", data);
    console.groupEnd();
    get().addProposalAction("Updated proposal", id, data);
  },

  deleteProposal: (id) => {
    set((state) => ({
      proposals: state.proposals.filter((p) => p.id !== id),
      selectedProposalId: state.selectedProposalId === id ? null : state.selectedProposalId,
    }));
    console.log(`[${new Date().toISOString()}] Proposal deleted:`, id);
    get().addProposalAction("Deleted proposal", id);
  },

  sendProposal: (id) => {
    const sentAt = new Date();
    set((state) => ({
      proposals: state.proposals.map((p) =>
        p.id === id ? { ...p, status: "Sent" as ProposalStatus, sentAt } : p
      ),
    }));
    console.log(`[${new Date().toISOString()}] Proposal sent:`, id);
    get().addProposalAction("Sent proposal", id, { sentAt });
  },

  acceptProposal: (id) => {
    set((state) => ({
      proposals: state.proposals.map((p) =>
        p.id === id ? { ...p, status: "Accepted" as ProposalStatus } : p
      ),
    }));
    console.log(`[${new Date().toISOString()}] Proposal accepted:`, id);
    get().addProposalAction("Accepted proposal", id);
  },

  declineProposal: (id) => {
    set((state) => ({
      proposals: state.proposals.map((p) =>
        p.id === id ? { ...p, status: "Declined" as ProposalStatus } : p
      ),
    }));
    console.log(`[${new Date().toISOString()}] Proposal declined:`, id);
    get().addProposalAction("Declined proposal", id);
  },

  getFilteredProposals: () => {
    const { filters, proposals } = get();
    return proposals.filter((proposal) => {
      const matchesStatus = filters.status === "All" || proposal.status === filters.status;
      const matchesClient = filters.client === "All" || proposal.client.name === filters.client;
      const matchesSearch =
        filters.search === "" ||
        proposal.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        proposal.client.name.toLowerCase().includes(filters.search.toLowerCase());
      return matchesStatus && matchesClient && matchesSearch;
    });
  },

  addProposalAction: (action, proposalId?, data?) => {
    set((state) => {
      const newAction: ProposalAction = {
        action,
        timestamp: new Date(),
        proposalId,
        data,
      };
      const updatedHistory = [newAction, ...state.actionHistory].slice(0, MAX_HISTORY);
      console.group(`[Proposal Action]`);
      console.log("Action:", action);
      console.log("Proposal ID:", proposalId);
      console.log("Timestamp:", newAction.timestamp.toISOString());
      if (data) console.log("Data:", data);
      console.groupEnd();
      return { actionHistory: updatedHistory };
    });
  },

  getStatusColor: (status): "default" | "success" | "warning" | "outline" => getStatusColor(status),
}));
