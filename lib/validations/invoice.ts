import { z } from "zod";

export const invoiceItemSchema = z.object({
  description: z.string().min(1),
  quantity: z.number().int().min(1),
  amount: z.number().min(0),
});

export const invoiceSchema = z.object({
  number: z.string().min(1),
  clientId: z.string().min(1),
  status: z.enum(["Draft", "Sent", "Paid", "Overdue"]),
  issuedAt: z.string().optional(),
  dueAt: z.string().optional(),
  items: z.array(invoiceItemSchema).min(1),
});

export type InvoiceInput = z.infer<typeof invoiceSchema>;
