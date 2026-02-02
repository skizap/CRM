import { z } from "zod";

export const projectSchema = z.object({
  name: z.string().min(1, "Project name is required"),
  clientId: z.string().min(1, "Client is required"),
  status: z.enum(["PLANNING", "IN_PROGRESS", "REVIEW", "COMPLETE"]),
  progress: z.number().min(0).max(100),
});

export type ProjectInput = z.infer<typeof projectSchema>;
