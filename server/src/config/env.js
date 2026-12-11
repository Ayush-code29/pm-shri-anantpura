import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
  NODE_ENV: z.enum([
    "development",
    "production",
    "test"
  ]).default("development"),

  PORT: z.coerce.number().int().positive().default(5000),

  CLIENT_URL: z.string().url(),

  MONGO_URI: z.string().min(1),

  JWT_SECRET: z.string().min(32),

  JWT_EXPIRES_IN: z.string().default("1d"),

  ADMIN_PASSWORD: z.string().min(1),
  COOKIE_NAME: z.string().default("school_admin_token"),

  COOKIE_SAME_SITE: z.enum([
    "strict",
    "lax",
    "none"
  ]).default("lax"),

  CLOUDINARY_CLOUD_NAME: z.string().default(""),

  CLOUDINARY_API_KEY: z.string().default(""),

  CLOUDINARY_API_SECRET: z.string().default(""),

  MAX_FILE_SIZE_MB: z.coerce.number().positive().default(20)
});

const result = envSchema.safeParse(process.env);

if (!result.success) {
  console.error(
    "Environment validation failed:",
    result.error.flatten().fieldErrors
  );

  process.exit(1);
}

export const env = result.data;