import dotenv from "dotenv";
import { createServer } from "http";
import app from "./app";
import { config } from "./config";
import { connectDatabase, isDatabaseEnabled } from "./config/database";
import { logger } from "./utils/logger";

// Load environment variables
dotenv.config();

// Create HTTP server
const server = createServer(app);

/**
 * Start the server
 */
async function startServer(): Promise<void> {
  try {
    // Debug log to check database enabled status
    logger.info(`Database enabled status: ${isDatabaseEnabled()}`);

    // Connect to database only if enabled
    if (isDatabaseEnabled()) {
      logger.info("Connecting to database...");
      await connectDatabase();
      logger.info("Database connected successfully");
    } else {
      logger.info("Database connection disabled - running in testing mode");
    }

    // Start listening on port
    server.listen(config.port, () => {
      const databaseStatus = isDatabaseEnabled()
        ? "Connected"
        : "Disabled (Testing Mode)";
      logger.info(`
🚀 MasterG Backend Server Started Successfully!
==================================================
📍 Environment: ${config.nodeEnv}
🌐 Server URL: http://localhost:${config.port}
🔧 API Version: ${config.apiVersion}
📚 API Docs: http://localhost:${config.port}/api-docs (dev only)
🏥 Health Check: http://localhost:${config.port}/health
📊 Database: ${databaseStatus}
==================================================
Server is ready to accept connections! 🎉
      `);
    });

    // Handle server errors
    server.on("error", (err: NodeJS.ErrnoException) => {
      if (err.syscall !== "listen") {
        throw err;
      }

      const bind =
        typeof config.port === "string"
          ? "Pipe " + config.port
          : "Port " + config.port;

      switch (err.code) {
        case "EACCES":
          logger.error(`${bind} requires elevated privileges`);
          process.exit(1);
          break;
        case "EADDRINUSE":
          logger.error(`${bind} is already in use`);
          process.exit(1);
          break;
        default:
          throw err;
      }
    });
  } catch (error) {
    logger.error("Failed to start server:", error);
    process.exit(1);
  }
}

/**
 * Graceful shutdown handler
 */
async function gracefulShutdown(signal: string): Promise<void> {
  logger.info(`Received ${signal}, starting graceful shutdown...`);

  server.close(async (err) => {
    if (err) {
      logger.error("Error during server shutdown:", err);
      process.exit(1);
    }

    try {
      logger.info("Server closed successfully");
      logger.info("Graceful shutdown completed");
      process.exit(0);
    } catch (error) {
      logger.error("Error during graceful shutdown:", error);
      process.exit(1);
    }
  });

  // Force shutdown after 30 seconds
  setTimeout(() => {
    logger.error(
      "Could not close connections in time, forcefully shutting down"
    );
    process.exit(1);
  }, 30000);
}

// Handle process signals
process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));
process.on("SIGINT", () => gracefulShutdown("SIGINT"));

// Handle uncaught exceptions
process.on("uncaughtException", (err: Error) => {
  logger.error("Uncaught Exception:", {
    message: err.message,
    stack: err.stack,
  });
  process.exit(1);
});

// Handle unhandled promise rejections
process.on("unhandledRejection", (reason: any, promise: Promise<any>) => {
  logger.error("Unhandled Rejection:", {
    reason,
    promise,
  });
  process.exit(1);
});

// Start the server
startServer().catch((error) => {
  logger.error("Failed to start application:", error);
  process.exit(1);
});
