import { createClient } from "@supabase/supabase-js";
import { Client } from "pg";
import { config } from "./index";
import { logger } from "../utils/logger";

let supabaseClient: any = null;
let pgClient: Client | null = null;

/**
 * Connect to database (Supabase or PostgreSQL)
 */
export async function connectDatabase(): Promise<void> {
  try {
    // Check if database is enabled
    if (!config.databaseEnabled) {
      logger.info("Database connection disabled - running in testing mode");
      return;
    }

    if (config.supabaseUrl && config.supabaseServiceRoleKey) {
      // Use Supabase
      supabaseClient = createClient(
        config.supabaseUrl,
        config.supabaseServiceRoleKey,
        {
          auth: {
            autoRefreshToken: false,
            persistSession: false,
          },
        }
      );

      // Test connection
      const { data, error } = await supabaseClient
        .from("users")
        .select("count", { count: "exact", head: true });

      if (error && error.code !== "PGRST116") {
        throw error;
      }

      logger.info("Connected to Supabase successfully");
    } else {
      // Use direct PostgreSQL connection
      pgClient = new Client({
        connectionString: config.databaseUrl,
        ssl:
          config.nodeEnv === "production"
            ? { rejectUnauthorized: false }
            : false,
      });

      await pgClient.connect();

      // Test connection
      await pgClient.query("SELECT 1");

      logger.info("Connected to PostgreSQL successfully");
    }
  } catch (error) {
    logger.error("Database connection failed:", error);
    throw error;
  }
}

/**
 * Get database client
 */
export function getDatabase() {
  if (!config.databaseEnabled) {
    throw new Error("Database is disabled - running in testing mode");
  }

  if (supabaseClient) {
    return { supabase: supabaseClient, type: "supabase" };
  } else if (pgClient) {
    return { pg: pgClient, type: "postgresql" };
  } else {
    throw new Error("No database connection available");
  }
}

/**
 * Check if database is enabled
 */
export function isDatabaseEnabled(): boolean {
  return config.databaseEnabled;
}
