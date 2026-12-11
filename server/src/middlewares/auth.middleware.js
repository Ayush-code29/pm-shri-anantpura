import jwt from "jsonwebtoken";

import { env } from "../config/env.js";
import { ApiError } from "../utils/ApiError.js";

export const requireAdmin = (req, res, next) => {
  const token = req.cookies?.[env.COOKIE_NAME];

  if (!token) {
    return next(
      new ApiError(401, "Admin authentication required")
    );
  }

  try {
    const payload = jwt.verify(
      token,
      env.JWT_SECRET,
      {
        issuer: "school-website-api",
        audience: "school-admin"
      }
    );

    if (
      payload.role !== "admin" ||
      payload.sub !== "school-admin"
    ) {
      throw new Error("Invalid admin token");
    }

    req.admin = {
      id: "school-admin",
      role: "admin"
    };

    next();

  } catch {
    next(
      new ApiError(401, "Invalid or expired admin session")
    );
  }
};

export const requireCsrf = (req, res, next) => {
  if (
    ["GET", "HEAD", "OPTIONS"].includes(req.method)
  ) {
    return next();
  }

  const cookieToken = req.cookies?.school_csrf;

  const headerToken = req.get("X-CSRF-Token");

  if (
    !cookieToken ||
    !headerToken ||
    cookieToken !== headerToken
  ) {
    return next(
      new ApiError(403, "Invalid CSRF token")
    );
  }

  next();
};