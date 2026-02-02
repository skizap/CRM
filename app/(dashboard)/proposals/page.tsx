"use client";

import { useState, useEffect, useCallback } from "react";
import { FileText, Plus, Download, LayoutGrid, List, Filter, Search, X } from "lucide-react";
import MainContent from "@/components/layouts/MainContent";
import { ProposalList } from "@/components/features/proposals/ProposalList";
import ProposalEditor from "@/components/features/proposals/ProposalEditor";
import ProposalPreview from "@/components/features/proposals/ProposalPreview";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useProposalStore } from "@/lib/stores/proposalStore";
import { mockClients } from "@/lib/data/mockData";
import type { ProposalStatus } from "@/lib/types/dashboard";

export default function ProposalsPage() {
  const [view, setView] = useState<"list" | "editor">("list");
  const [isLoading, setIsLoading] = useState(true);
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const {
    filters,
    selectedProposalId,
    setStatusFilter,
    setClientFilter,
    setSearchQuery,
    clearFilters,
    selectProposal,
    getFilteredProposals,
    proposals,
  } = useProposalStore();

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(debouncedSearch);
    }, 300);
    return () => clearTimeout(timer);
  }, [debouncedSearch, setSearchQuery]);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const filteredProposals = getFilteredProposals();
  const selectedProposal = proposals.find((p) => p.id === selectedProposalId);

  // Calculate stats
  const stats = {
    total: proposals.length,
    draft: proposals.filter((p) => p.status === "Draft").length,
    sent: proposals.filter((p) => p.status === "Sent").length,
    accepted: proposals.filter((p) => p.status === "Accepted").length,
  };

  const handleSelectProposal = useCallback((id: string) => {
    selectProposal(id);
    setView("editor");
  }, [selectProposal]);

  const handleBackToList = useCallback(() => {
    setView("list");
    selectProposal(null);
  }, [selectProposal]);

  const activeFilterCount =
    (filters.status !== "All" ? 1 : 0) + (filters.client !== "All" ? 1 : 0) + (filters.search ? 1 : 0);

  if (isLoading) {
    return (
      <MainContent
        title="Proposals"
        description="Draft, edit, and share polished proposals."
        breadcrumbs={[{ label: "Proposals" }]}
      >
        <div className="space-y-6">
          <div className="grid grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-24" />
            ))}
          </div>
          <Skeleton className="h-12" />
          <div className="grid gap-6 lg:grid-cols-[3fr,2fr]">
            <Skeleton className="h-96" />
            <Skeleton className="h-96" />
          </div>
        </div>
      </MainContent>
    );
  }

  return (
    <MainContent
      title="Proposals"
      description="Draft, edit, and share polished proposals."
      breadcrumbs={[{ label: "Proposals" }]}
    >
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-lg border border-[var(--color-border)] bg-white p-4 shadow-sm">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-[var(--color-primary)]" />
              <span className="text-sm text-[var(--color-text-secondary)]">Total Proposals</span>
            </div>
            <p className="mt-2 text-2xl font-bold text-[var(--color-text)]">{stats.total}</p>
          </div>
          <div className="rounded-lg border border-[var(--color-border)] bg-white p-4 shadow-sm">
            <div className="flex items-center gap-2">
              <div className="h-5 w-5 rounded-full border-2 border-[var(--color-border)]" />
              <span className="text-sm text-[var(--color-text-secondary)]">Draft</span>
            </div>
            <p className="mt-2 text-2xl font-bold text-[var(--color-text)]">{stats.draft}</p>
          </div>
          <div className="rounded-lg border border-[var(--color-border)] bg-white p-4 shadow-sm">
            <div className="flex items-center gap-2">
              <div className="h-5 w-5 rounded-full bg-[var(--color-accent)]" />
              <span className="text-sm text-[var(--color-text-secondary)]">Sent</span>
            </div>
            <p className="mt-2 text-2xl font-bold text-[var(--color-text)]">{stats.sent}</p>
          </div>
          <div className="rounded-lg border border-[var(--color-border)] bg-white p-4 shadow-sm">
            <div className="flex items-center gap-2">
              <div className="h-5 w-5 rounded-full bg-[var(--color-primary)]" />
              <span className="text-sm text-[var(--color-text-secondary)]">Accepted</span>
            </div>
            <p className="mt-2 text-2xl font-bold text-[var(--color-text)]">{stats.accepted}</p>
          </div>
        </div>

        {/* Filters Bar */}
        <div className="flex flex-wrap items-center gap-3 rounded-lg border border-[var(--color-border)] bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
            <Filter className="h-4 w-4" />
            <span>Filters:</span>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="w-32 justify-between">
                {filters.status === "All" ? "Status" : filters.status}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => setStatusFilter("All")}>All Status</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setStatusFilter("Draft")}>Draft</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setStatusFilter("Sent")}>Sent</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setStatusFilter("Accepted")}>Accepted</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setStatusFilter("Declined")}>Declined</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="w-40 justify-between">
                {filters.client === "All" ? "Client" : filters.client}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => setClientFilter("All")}>All Clients</DropdownMenuItem>
              {mockClients.map((client) => (
                <DropdownMenuItem key={client.id} onClick={() => setClientFilter(client.name)}>
                  {client.name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <div className="relative flex-1 min-w-48">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-text-secondary)]" />
            <Input
              placeholder="Search proposals..."
              className="pl-9"
              value={debouncedSearch}
              onChange={(e) => setDebouncedSearch(e.target.value)}
            />
            {debouncedSearch && (
              <button
                onClick={() => setDebouncedSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {activeFilterCount > 0 && (
            <Button variant="ghost" size="sm" onClick={clearFilters}>
              Clear {activeFilterCount} filter{activeFilterCount > 1 ? "s" : ""}
            </Button>
          )}
        </div>

        {/* Active Filter Badges */}
        {activeFilterCount > 0 && (
          <div className="flex flex-wrap gap-2">
            {filters.status !== "All" && (
              <Badge variant="default" className="gap-1">
                Status: {filters.status}
                <X className="h-3 w-3 cursor-pointer" onClick={() => setStatusFilter("All")} />
              </Badge>
            )}
            {filters.client !== "All" && (
              <Badge variant="default" className="gap-1">
                Client: {filters.client}
                <X className="h-3 w-3 cursor-pointer" onClick={() => setClientFilter("All")} />
              </Badge>
            )}
            {filters.search && (
              <Badge variant="default" className="gap-1">
                Search: {filters.search}
                <X className="h-3 w-3 cursor-pointer" onClick={() => {
                  setDebouncedSearch("");
                  setSearchQuery("");
                }} />
              </Badge>
            )}
          </div>
        )}

        {/* Action Bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button onClick={() => setView("editor")}>
              <Plus className="mr-2 h-4 w-4" />
              New Proposal
            </Button>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant={view === "list" ? "default" : "outline"}
              size="icon"
              onClick={() => setView("list")}
            >
              <LayoutGrid className="h-4 w-4" />
            </Button>
            <Button
              variant={view === "editor" ? "default" : "outline"}
              size="icon"
              onClick={() => view === "editor" && handleBackToList()}
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Content */}
        {view === "list" ? (
          <ProposalList
            proposals={filteredProposals}
            onSelect={handleSelectProposal}
            selectedId={selectedProposalId}
          />
        ) : (
          <div className="grid gap-6 lg:grid-cols-[3fr,2fr]">
            <ProposalEditor
              proposal={selectedProposal}
              onBack={handleBackToList}
            />
            <ProposalPreview proposal={selectedProposal} />
          </div>
        )}
      </div>
    </MainContent>
  );
}
