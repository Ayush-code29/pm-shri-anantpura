import express from "express";

import cors from "cors";

import helmet from "helmet";

import cookieParser from "cookie-parser";

import { env } from "./config/env.js";

import apiRoutes from "./routes/index.js";

import {
  apiLimiter
} from "./middlewares/rateLimit.middleware.js";

import {
  notFound,
  errorHandler
} from "./middlewares/error.middleware.js";

const app = express();

app.disable("x-powered-by");

// Security headers
app.use(helmet());

// CORS
app.use(
  cors({
    origin: env.CLIENT_URL,

    credentials: true,

    methods: [
      "GET",
      "POST",
      "PATCH",
      "PUT",
      "DELETE",
      "OPTIONS"
    ],

    allowedHeaders: [
      "Content-Type",
      "X-CSRF-Token",
      "X-Upload-Type"
    ]
  })
);

// Body parsing
app.use(
  express.json({
    limit: "1mb"
  })
);

app.use(
  express.urlencoded({
    extended: true,
    limit: "1mb"
  })
);

// Cookies
app.use(cookieParser());

// Rate limiting
app.use("/api", apiLimiter);

// API versioning
app.use("/api/v1", apiRoutes);

// Error handling
app.use(notFound);

app.use(errorHandler);

export default app;