import jwt from "jsonwebtoken";
import { randomBytes } from "node:crypto";
import { env } from "../config/env.js";

export const createAdminToken = () => {
  return jwt.sign(
    {
      role: "admin"
    },
    env.JWT_SECRET,
    {
      subject: "school-admin",
      expiresIn: env.JWT_EXPIRES_IN,
      issuer: "school-website-api",
      audience: "school-admin"
    }
  );
};

export const createCsrfToken = () => {
  return randomBytes(32).toString("hex");
};