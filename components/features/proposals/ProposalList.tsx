"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { formatCurrency } from "@/lib/utils/currency";
import { formatDate } from "@/lib/utils/date";
import type { Proposal, ProposalStatus } from "@/lib/types/dashboard";

interface ProposalCardProps {
  title: string;
  client: { name: string; company: string };
  status: ProposalStatus;
  total: number;
  createdAt: Date;
  onClick: () => void;
  isSelected: boolean;
}

export function ProposalCard({
  title,
  client,
  status,
  total,
  createdAt,
  onClick,
  isSelected,
}: ProposalCardProps) {
  const getStatusColor = (status: ProposalStatus): "default" | "success" | "warning" | "outline" => {
    switch (status) {
      case "Draft":
        return "outline";
      case "Sent":
        return "warning";
      case "Accepted":
        return "success";
      case "Declined":
        return "default";
      default:
        return "outline";
    }
  };

  return (
    <Card
      onClick={onClick}
      className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
        isSelected ? "ring-2 ring-[var(--color-primary)]" : ""
      }`}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-lg font-semibold text-[var(--color-text)]">
              {title}
            </h3>
            <p className="text-sm text-[var(--color-text-secondary)]">
              {client.name} · {client.company}
            </p>
          </div>
          <Badge variant={getStatusColor(status)} className="ml-2 shrink-0">
            {status}
          </Badge>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-lg font-semibold text-[var(--color-primary)]">
            {formatCurrency(total)}
          </span>
          <span className="text-xs text-[var(--color-text-secondary)]">
            {formatDate(createdAt)}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}

interface ProposalListProps {
  proposals: Proposal[];
  onSelect: (id: string) => void;
  selectedId: string | null;
}

export function ProposalList({ proposals, onSelect, selectedId }: ProposalListProps) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-32" />
        ))}
      </div>
    );
  }

  if (proposals.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-12">
        <p className="text-sm text-[var(--color-text-secondary)]">
          No proposals found
        </p>
        <p className="text-xs text-[var(--color-text-secondary)]">
          Try adjusting your filters or create a new proposal
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {proposals.map((proposal) => (
        <ProposalCard
          key={proposal.id}
          title={proposal.title}
          client={proposal.client}
          status={proposal.status}
          total={proposal.total}
          createdAt={proposal.createdAt}
          onClick={() => onSelect(proposal.id)}
          isSelected={selectedId === proposal.id}
        />
      ))}
    </div>
  );
}
