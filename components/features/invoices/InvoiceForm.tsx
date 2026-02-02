"use client";

import { useState, useEffect } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { invoiceSchema, invoiceItemSchema } from "@/lib/validations/invoice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ArrowLeft, Save, Send, Trash2, Plus, Minus } from "lucide-react";
import { useInvoiceStore } from "@/lib/stores/invoiceStore";
import { mockClients } from "@/lib/data/mockData";
import type { Invoice, InvoiceItem } from "@/lib/types/dashboard";
import { formatCurrency } from "@/lib/utils/currency";
import { format } from "date-fns";

interface InvoiceFormProps {
  invoice?: Invoice;
  onBack?: () => void;
}

export default function InvoiceForm({ invoice, onBack }: InvoiceFormProps) {
  const { updateInvoice, sendInvoice, deleteInvoice, createInvoice, addLineItem, removeLineItem } = useInvoiceStore();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm({
    resolver: zodResolver(invoiceSchema),
    defaultValues: {
      number: invoice?.invoiceNumber || "",
      clientId: invoice?.clientId || "",
      status: invoice?.status || "Draft",
      issuedAt: invoice?.issuedAt ? format(invoice.issuedAt, "yyyy-MM-dd") : format(new Date(), "yyyy-MM-dd"),
      dueAt: invoice?.dueAt ? format(invoice.dueAt, "yyyy-MM-dd") : format(new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), "yyyy-MM-dd"),
      notes: invoice?.notes || "",
      items: invoice?.items || [{ id: "temp-1", description: "", quantity: 1, amount: 0 }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "items",
  });

  useEffect(() => {
    if (invoice) {
      form.reset({
        number: invoice.invoiceNumber,
        clientId: invoice.clientId,
        status: invoice.status,
        issuedAt: format(invoice.issuedAt, "yyyy-MM-dd"),
        dueAt: format(invoice.dueAt, "yyyy-MM-dd"),
        notes: invoice.notes || "",
        items: invoice.items,
      });
    }
  }, [invoice, form]);

  const calculateTotal = (items: InvoiceItem[]) => {
    return items.reduce((sum, item) => sum + (item.quantity * item.amount), 0);
  };

  const watchedItems = form.watch("items") || [];
  const total = calculateTotal(watchedItems);
  const selectedClient = mockClients.find((c) => c.id === form.watch("clientId"));

  const handleAddItem = () => {
    append({ id: `temp-${Date.now()}`, description: "", quantity: 1, amount: 0 });
  };

  const handleRemoveItem = (index: number) => {
    if (fields.length > 1) {
      remove(index);
    }
  };

  const handleSave = form.handleSubmit(async (data) => {
    setIsSubmitting(true);
    try {
      if (invoice) {
        updateInvoice(invoice.id, {
          invoiceNumber: data.number,
          clientId: data.clientId,
          client: selectedClient || invoice.client,
          status: data.status as Invoice["status"],
          issuedAt: new Date(data.issuedAt),
          dueAt: new Date(data.dueAt),
          notes: data.notes,
          items: data.items,
          total: calculateTotal(data.items),
        });
      } else {
        if (selectedClient) {
          createInvoice({
            invoiceNumber: data.number,
            clientId: data.clientId,
            client: selectedClient,
            status: data.status as Invoice["status"],
            issuedAt: new Date(data.issuedAt),
            dueAt: new Date(data.dueAt),
            notes: data.notes,
            items: data.items,
          });
        }
      }
      console.log(`[${new Date().toISOString()}] Invoice saved successfully`);
    } finally {
      setIsSubmitting(false);
    }
  });

  const handleSend = () => {
    if (invoice && invoice.status === "Draft") {
      sendInvoice(invoice.id);
    }
  };

  const handleDelete = () => {
    if (invoice) {
      deleteInvoice(invoice.id);
      onBack?.();
    }
  };

  return (
    <div className="rounded-lg border border-[var(--color-border)] bg-white p-6 shadow-sm">
      {onBack && (
        <Button variant="ghost" size="sm" onClick={onBack} className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to List
        </Button>
      )}

      <form onSubmit={handleSave} className="space-y-4">
        <div>
          <Label htmlFor="number">Invoice Number</Label>
          <Input
            id="number"
            {...form.register("number")}
            placeholder="INV-2024-001"
            className={form.formState.errors.number ? "border-red-500" : ""}
          />
          {form.formState.errors.number && (
            <p className="mt-1 text-xs text-red-500">{form.formState.errors.number.message}</p>
          )}
        </div>

        <div>
          <Label>Client</Label>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="w-full justify-between">
                {selectedClient ? `${selectedClient.name} (${selectedClient.company})` : "Select Client"}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
              {mockClients.map((client) => (
                <DropdownMenuItem
                  key={client.id}
                  onClick={() => form.setValue("clientId", client.id)}
                >
                  {client.name} ({client.company})
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          {form.formState.errors.clientId && (
            <p className="mt-1 text-xs text-red-500">{form.formState.errors.clientId.message}</p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="issuedAt">Issued Date</Label>
            <Input
              id="issuedAt"
              type="date"
              {...form.register("issuedAt")}
            />
          </div>
          <div>
            <Label htmlFor="dueAt">Due Date</Label>
            <Input
              id="dueAt"
              type="date"
              {...form.register("dueAt")}
            />
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <Label>Line Items</Label>
            <Button type="button" variant="outline" size="sm" onClick={handleAddItem}>
              <Plus className="mr-1 h-3 w-3" />
              Add Item
            </Button>
          </div>
          <div className="space-y-2">
            {fields.map((field, index) => (
              <div key={field.id} className="flex items-start gap-2 rounded-md border border-[var(--color-border)] p-2">
                <div className="flex-1">
                  <Input
                    placeholder="Description"
                    {...form.register(`items.${index}.description`)}
                    className="mb-1"
                  />
                </div>
                <div className="w-24">
                  <Input
                    type="number"
                    placeholder="Qty"
                    {...form.register(`items.${index}.quantity`, { valueAsNumber: true })}
                  />
                </div>
                <div className="w-28">
                  <Input
                    type="number"
                    placeholder="Amount"
                    {...form.register(`items.${index}.amount`, { valueAsNumber: true })}
                  />
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => handleRemoveItem(index)}
                  disabled={fields.length <= 1}
                >
                  <Minus className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
          {form.formState.errors.items && (
            <p className="text-xs text-red-500">{form.formState.errors.items.message}</p>
          )}
        </div>

        <div className="flex items-center justify-between rounded-md bg-[var(--color-secondary)]/30 p-3">
          <span className="font-semibold">Total</span>
          <span className="text-xl font-bold text-[var(--color-primary)]">{formatCurrency(total)}</span>
        </div>

        <div>
          <Label htmlFor="notes">Notes</Label>
          <Textarea
            id="notes"
            {...form.register("notes")}
            placeholder="Additional notes..."
            rows={3}
          />
        </div>

        <div className="flex items-center justify-between pt-4">
          <Button
            type="button"
            variant="destructive"
            onClick={handleDelete}
            disabled={!invoice}
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Delete
          </Button>
          <div className="flex gap-2">
            <Button type="submit" variant="outline" disabled={isSubmitting}>
              <Save className="mr-2 h-4 w-4" />
              Save Draft
            </Button>
            <Button
              type="button"
              onClick={handleSend}
              disabled={!invoice || invoice.status !== "Draft"}
            >
              <Send className="mr-2 h-4 w-4" />
              Send Invoice
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
