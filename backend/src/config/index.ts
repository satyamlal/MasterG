import { z } from "zod";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

// Configuration schema for validation
const configSchema = z.object({
  nodeEnv: z.enum(["development", "production", "test"]).default("development"),
  port: z.coerce.number().min(1000).max(65535).default(5000),
  apiVersion: z.string().default("v1"),

  databaseEnabled: z
    .string()
    .transform((val) => val === "true")
    .default("true"),
  databaseUrl: z.string().optional(),
  supabaseUrl: z.string().optional(),
  supabaseAnonKey: z.string().optional(),
  supabaseServiceRoleKey: z.string().optional(),

  jwtSecret: z.string().min(32, "JWT secret must be at least 32 characters"),
  jwtExpiresIn: z.string().default("7d"),
  jwtRefreshSecret: z
    .string()
    .min(32, "JWT refresh secret must be at least 32 characters"),
  jwtRefreshExpiresIn: z.string().default("30d"),

  bcryptSaltRounds: z.coerce.number().min(10).max(15).default(12),
  sessionSecret: z
    .string()
    .min(32, "Session secret must be at least 32 characters")
    .optional(),

  frontendUrl: z.string().url("Invalid frontend URL"),
  allowedOrigins: z
    .string()
    .transform((str) => str.split(",").map((s) => s.trim())),

  rateLimitWindowMs: z.coerce.number().default(15 * 60 * 1000),
  rateLimitMaxRequests: z.coerce.number().default(100),
  authRateLimitWindowMs: z.coerce.number().default(15 * 60 * 1000),
  authRateLimitMaxRequests: z.coerce.number().default(5),

  emailService: z.string().optional(),
  emailHost: z.string().optional(),
  emailPort: z.coerce.number().optional(),
  emailUser: z.string().optional(),
  emailPassword: z.string().optional(),
  emailFrom: z.string().email("Invalid email from address").optional(),

  maxFileSize: z.coerce.number().default(5 * 1024 * 1024),
  allowedFileTypes: z.string().default("jpg,jpeg,png,pdf,doc,docx"),

  logLevel: z.enum(["error", "warn", "info", "debug"]).default("info"),
});

function parseConfig() {
  const rawConfig = {
    nodeEnv: process.env.NODE_ENV,
    port: process.env.PORT,
    apiVersion: process.env.API_VERSION,

    databaseEnabled: process.env.DATABASE_ENABLED,
    databaseUrl: process.env.DATABASE_URL,
    supabaseUrl: process.env.SUPABASE_URL,
    supabaseAnonKey: process.env.SUPABASE_ANON_KEY,
    supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY,

    jwtSecret: process.env.JWT_SECRET,
    jwtExpiresIn: process.env.JWT_EXPIRES_IN,
    jwtRefreshSecret: process.env.JWT_REFRESH_SECRET,
    jwtRefreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN,

    bcryptSaltRounds: process.env.BCRYPT_SALT_ROUNDS,
    sessionSecret: process.env.SESSION_SECRET,

    frontendUrl: process.env.FRONTEND_URL,
    allowedOrigins: process.env.ALLOWED_ORIGINS,

    rateLimitWindowMs: process.env.RATE_LIMIT_WINDOW_MS,
    rateLimitMaxRequests: process.env.RATE_LIMIT_MAX_REQUESTS,
    authRateLimitWindowMs: process.env.AUTH_RATE_LIMIT_WINDOW_MS,
    authRateLimitMaxRequests: process.env.AUTH_RATE_LIMIT_MAX_REQUESTS,

    emailService: process.env.EMAIL_SERVICE,
    emailHost: process.env.EMAIL_HOST,
    emailPort: process.env.EMAIL_PORT,
    emailUser: process.env.EMAIL_USER,
    emailPassword: process.env.EMAIL_PASSWORD,
    emailFrom: process.env.EMAIL_FROM,

    maxFileSize: process.env.MAX_FILE_SIZE,
    allowedFileTypes: process.env.ALLOWED_FILE_TYPES,

    logLevel: process.env.LOG_LEVEL,
  };

  try {
    const config = configSchema.parse(rawConfig);

    // Additional validation: require databaseUrl only when database is enabled
    if (config.databaseEnabled && !config.databaseUrl) {
      throw new z.ZodError([
        {
          code: "custom",
          path: ["databaseUrl"],
          message: "Database URL is required when DATABASE_ENABLED is true",
        },
      ]);
    }

    return config;
  } catch (error) {
    if (error instanceof z.ZodError) {
      console.error("❌ Configuration validation failed:");
      error.errors.forEach((err) => {
        console.error(`  - ${err.path.join(".")}: ${err.message}`);
      });
      console.error(
        "\n💡 Please check your .env file and ensure all required variables are set correctly."
      );
    }
    process.exit(1);
  }
}

export const config = parseConfig();

export type Config = typeof config;
