"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { formatCurrency } from "@/lib/utils/currency";
import { formatDate, isOverdue } from "@/lib/utils/date";
import type { Invoice, InvoiceStatus } from "@/lib/types/dashboard";
import { AlertCircle } from "lucide-react";

interface InvoiceCardProps {
  number: string;
  client: { name: string; company: string };
  status: InvoiceStatus;
  total: number;
  issuedAt: Date;
  dueAt: Date;
  onClick: () => void;
  isSelected: boolean;
}

export function InvoiceCard({
  number,
  client,
  status,
  total,
  issuedAt,
  dueAt,
  onClick,
  isSelected,
}: InvoiceCardProps) {
  const getStatusColor = (status: InvoiceStatus): "default" | "success" | "warning" | "outline" => {
    switch (status) {
      case "Draft":
        return "outline";
      case "Sent":
        return "warning";
      case "Paid":
        return "success";
      case "Overdue":
        return "default";
      default:
        return "outline";
    }
  };

  const overdue = status !== "Paid" && isOverdue(dueAt);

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
            <h3 className="truncate text-base font-semibold text-[var(--color-text)]">
              {number}
            </h3>
            <p className="text-sm text-[var(--color-text-secondary)]">
              {client.name} · {client.company}
            </p>
          </div>
          <div className="ml-2 flex shrink-0 items-center gap-1">
            {overdue && (
              <AlertCircle className="h-4 w-4 text-[var(--color-accent)]" />
            )}
            <Badge variant={getStatusColor(status)}>
              {status}
            </Badge>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-lg font-semibold text-[var(--color-primary)]">
            {formatCurrency(total)}
          </span>
        </div>
        <div className="mt-2 flex items-center justify-between text-xs text-[var(--color-text-secondary)]">
          <span>Issued: {formatDate(issuedAt)}</span>
          <span className={overdue ? "font-medium text-[var(--color-accent)]" : ""}>
            Due: {formatDate(dueAt)}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}

interface InvoiceListProps {
  invoices: Invoice[];
  onSelect: (id: string) => void;
  selectedId: string | null;
}

export function InvoiceList({ invoices, onSelect, selectedId }: InvoiceListProps) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-36" />
        ))}
      </div>
    );
  }

  if (invoices.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-12">
        <p className="text-sm text-[var(--color-text-secondary)]">
          No invoices found
        </p>
        <p className="text-xs text-[var(--color-text-secondary)]">
          Try adjusting your filters or create a new invoice
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {invoices.map((invoice) => (
        <InvoiceCard
          key={invoice.id}
          number={invoice.invoiceNumber}
          client={invoice.client}
          status={invoice.status}
          total={invoice.total}
          issuedAt={invoice.issuedAt}
          dueAt={invoice.dueAt}
          onClick={() => onSelect(invoice.id)}
          isSelected={selectedId === invoice.id}
        />
      ))}
    </div>
  );
}
