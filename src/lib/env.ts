import { z } from "zod";

const serverEnvSchema = z.object({
  MONGODB_URI: z.string().min(1).optional(),
  OPENAI_API_KEY: z.string().min(1).optional(),
  AUTH_SECRET: z.string().min(1).optional(),
  AUTH_GOOGLE_ID: z.string().min(1).optional(),
  AUTH_GOOGLE_SECRET: z.string().min(1).optional(),
  REDIS_URL: z.string().min(1).optional(),
  RESEND_API_KEY: z.string().min(1).optional(),
});

export function getServerEnv() {
  return serverEnvSchema.parse({
    MONGODB_URI: process.env.MONGODB_URI || undefined,
    OPENAI_API_KEY: process.env.OPENAI_API_KEY || undefined,
    AUTH_SECRET: process.env.AUTH_SECRET || undefined,
    AUTH_GOOGLE_ID: process.env.AUTH_GOOGLE_ID || undefined,
    AUTH_GOOGLE_SECRET: process.env.AUTH_GOOGLE_SECRET || undefined,
    REDIS_URL: process.env.REDIS_URL || undefined,
    RESEND_API_KEY: process.env.RESEND_API_KEY || undefined,
  });
}