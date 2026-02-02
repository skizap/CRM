import { z } from "zod";

export const proposalSchema = z.object({
  title: z.string().min(1),
  clientId: z.string().min(1),
  status: z.enum(["DRAFT", "SENT", "ACCEPTED", "DECLINED"]),
  total: z.number().min(0),
});

export type ProposalInput = z.infer<typeof proposalSchema>;
