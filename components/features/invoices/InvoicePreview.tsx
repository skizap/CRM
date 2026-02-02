import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Invoice } from "@/lib/types/dashboard";
import { useInvoiceStore } from "@/lib/stores/invoiceStore";
import { formatCurrency } from "@/lib/utils/currency";
import { formatDate } from "@/lib/utils/date";
import { FileDown, Check, AlertCircle, Send } from "lucide-react";

interface InvoicePreviewProps {
  invoice?: Invoice;
}

export default function InvoicePreview({ invoice }: InvoicePreviewProps) {
  const { sendInvoice, markAsPaid, markAsOverdue, getStatusColor } = useInvoiceStore();

  if (!invoice) {
    return (
      <div className="rounded-lg border border-[var(--color-border)] bg-white p-6 shadow-sm">
        <div className="flex h-64 items-center justify-center text-center">
          <div>
            <p className="text-sm text-[var(--color-text-secondary)]">
              Select an invoice to preview
            </p>
            <p className="text-xs text-[var(--color-text-secondary)]">
              Or create a new invoice to get started
            </p>
          </div>
        </div>
      </div>
    );
  }

  const handleSend = () => {
    if (invoice.status === "Draft") {
      sendInvoice(invoice.id);
    }
  };

  const handleMarkPaid = () => {
    if (invoice.status === "Sent" || invoice.status === "Overdue") {
      markAsPaid(invoice.id);
    }
  };

  const handleMarkOverdue = () => {
    if (invoice.status === "Sent") {
      markAsOverdue(invoice.id);
    }
  };

  return (
    <div className="rounded-lg border border-[var(--color-border)] bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-semibold text-[var(--color-text)]">{invoice.invoiceNumber}</h3>
            <Badge variant={getStatusColor(invoice.status)}>{invoice.status}</Badge>
          </div>
          <p className="text-sm text-[var(--color-text-secondary)]">Issued {formatDate(invoice.issuedAt)}</p>
        </div>
        <Button variant="outline" size="sm">
          <FileDown className="mr-2 h-4 w-4" />
          Export PDF
        </Button>
      </div>

      <div className="mt-6 space-y-4">
        <div>
          <p className="text-sm text-[var(--color-text-secondary)]">Bill To</p>
          <p className="font-medium text-[var(--color-text)]">{invoice.client.name}</p>
          <p className="text-sm text-[var(--color-text-secondary)]">{invoice.client.company}</p>
          <p className="text-sm text-[var(--color-text-secondary)]">{invoice.client.email}</p>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-[var(--color-text-secondary)]">Issued Date</p>
            <p className="text-[var(--color-text)]">{formatDate(invoice.issuedAt)}</p>
          </div>
          <div>
            <p className="text-[var(--color-text-secondary)]">Due Date</p>
            <p className={`font-medium ${invoice.status === 'Overdue' ? 'text-red-500' : 'text-[var(--color-text)]'}`}>
              {formatDate(invoice.dueAt)}
            </p>
          </div>
        </div>

        <div className="mt-4">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)]">
                <th className="py-2 text-left font-medium text-[var(--color-text-secondary)]">Description</th>
                <th className="py-2 text-right font-medium text-[var(--color-text-secondary)]">Qty</th>
                <th className="py-2 text-right font-medium text-[var(--color-text-secondary)]">Amount</th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item, index) => (
                <tr key={item.id || index} className="border-b border-[var(--color-border)]/50">
                  <td className="py-2 text-[var(--color-text)]">{item.description}</td>
                  <td className="py-2 text-right text-[var(--color-text-secondary)]">{item.quantity}</td>
                  <td className="py-2 text-right text-[var(--color-text-secondary)]">{formatCurrency(item.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between border-t border-[var(--color-border)] pt-4">
          <span className="font-semibold text-[var(--color-text)]">Total</span>
          <span className="text-xl font-bold text-[var(--color-primary)]">{formatCurrency(invoice.total)}</span>
        </div>

        {invoice.notes && (
          <div className="rounded-md bg-[var(--color-secondary)]/30 p-3 text-sm text-[var(--color-text-secondary)]">
            <p className="font-medium text-[var(--color-text)]">Notes</p>
            <p>{invoice.notes}</p>
          </div>
        )}

        <div className="mt-6 space-y-2">
          {invoice.status === "Draft" && (
            <Button className="w-full" onClick={handleSend}>
              <Send className="mr-2 h-4 w-4" />
              Send Invoice
            </Button>
          )}

          {(invoice.status === "Sent" || invoice.status === "Overdue") && (
            <>
              <Button className="w-full" onClick={handleMarkPaid}>
                <Check className="mr-2 h-4 w-4" />
                Mark as Paid
              </Button>
              {invoice.status === "Sent" && (
                <Button variant="outline" className="w-full" onClick={handleMarkOverdue}>
                  <AlertCircle className="mr-2 h-4 w-4" />
                  Mark as Overdue
                </Button>
              )}
            </>
          )}

          {invoice.status === "Paid" && (
            <div className="rounded-md bg-[var(--color-primary)]/20 p-3 text-center text-sm text-[var(--color-text)]">
              <Check className="mr-1 inline h-4 w-4" />
              This invoice has been paid
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
