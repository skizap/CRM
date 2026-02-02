"use client";

import { Badge } from "@/components/ui/badge";
import { useInvoiceStore } from "@/lib/stores/invoiceStore";
import type { InvoiceStatus as InvoiceStatusType } from "@/lib/types/dashboard";

export default function InvoiceStatus() {
  const { filters, setStatusFilter, invoices } = useInvoiceStore();

  const stats = {
    Draft: invoices.filter((inv) => inv.status === "Draft").length,
    Sent: invoices.filter((inv) => inv.status === "Sent").length,
    Paid: invoices.filter((inv) => inv.status === "Paid").length,
    Overdue: invoices.filter((inv) => inv.status === "Overdue").length,
  };

  const statuses: { label: InvoiceStatusType; color: "default" | "success" | "warning" | "outline" }[] = [
    { label: "Draft", color: "outline" },
    { label: "Sent", color: "warning" },
    { label: "Paid", color: "success" },
    { label: "Overdue", color: "default" },
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {statuses.map((status) => (
        <Badge
          key={status.label}
          variant={status.color}
          className={`cursor-pointer transition-all ${
            filters.status === status.label ? "ring-2 ring-[var(--color-primary)]" : "hover:opacity-80"
          }`}
          onClick={() => setStatusFilter(status.label === filters.status ? "All" : status.label)}
        >
          {status.label}: {stats[status.label]}
        </Badge>
      ))}
    </div>
  );
}
