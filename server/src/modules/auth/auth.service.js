import bcrypt from "bcrypt";

import { env } from "../../config/env.js";

import { ApiError } from "../../utils/ApiError.js";

import {
  createAdminToken,
  createCsrfToken
} from "../../utils/token.js";

export const loginAdmin = async (password) => {
  const isPasswordValid =
  password === process.env.ADMIN_PASSWORD;

if (!isPasswordValid) {
  throw new ApiError(401, "Invalid admin password");
}

  return {
    token: createAdminToken(),
    csrfToken: createCsrfToken()
  };
};