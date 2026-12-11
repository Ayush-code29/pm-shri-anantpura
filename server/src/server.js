import { env } from "./config/env.js";

import { connectDB } from "./config/db.js";

import app from "./app.js";

let server;

const startServer = async () => {
  try {
    // Connect database first
    await connectDB();

    // Start server
    server = app.listen(
      env.PORT,
      () => {
        console.log(
          `School API running on port ${env.PORT}`
        );

        console.log(
          `Environment: ${env.NODE_ENV}`
        );
      }
    );

  } catch (error) {
    console.error(
      "Server startup failed:",
      error
    );

    process.exit(1);
  }
};

const shutdown = (signal) => {
  console.log(
    `${signal} received. Shutting down...`
  );

  if (server) {
    server.close(async () => {
      const mongoose = await import("mongoose");

      await mongoose.default.connection.close();

      process.exit(0);
    });
  } else {
    process.exit(0);
  }
};

process.on("SIGINT", () => {
  shutdown("SIGINT");
});

process.on("SIGTERM", () => {
  shutdown("SIGTERM");
});

startServer();