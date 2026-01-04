import { z } from "zod";

const envSchema = z.object({
  SERVER_NAME: z.string().trim(),
  SERVER_PORT: z.coerce.number().int().min(1).max(65535).default(8080),
  SERVER_LOG_LEVEL: z.enum(["debug", "info", "error"]).default("info"),

  PUBLIC_DIR: z.string().trim().default("public"),

  DATABASE_URL: z.url(),

  CORS_ORIGINS: z.string().transform((val) => {
    if (val === "*") return val;
    return val.split(",").map((v) => v.trim());
  }),
});

const result = envSchema.safeParse(process.env);
if (result.error) {
  throw new Error(`Invalid environment variables: ${result.error.message}`);
}

const env = result.data;

export default env;
