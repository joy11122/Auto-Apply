import { z } from "zod";

export const profileInputSchema = z.object({
  fullName: z.string().trim().max(100).default(""),
  phone: z.string().trim().max(30).default(""),
  location: z.string().trim().max(100).default("Bangladesh"),
  headline: z.string().trim().max(160).default(""),
  skills: z.array(z.string().trim().min(1).max(40)).max(30).default([]),
}).strict();

export const resumeUploadSchema = z.object({
  fileName: z.string().trim().min(1).max(180).refine((name) => !/[\\/]/.test(name), "Invalid file name"),
  contentType: z.enum([
    "application/pdf",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ]),
  size: z.number().int().positive().max(5 * 1024 * 1024),
}).strict();

export type ProfileInput = z.infer<typeof profileInputSchema>;
