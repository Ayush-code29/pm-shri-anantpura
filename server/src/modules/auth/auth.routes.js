import { Router } from "express";

import {
  login,
  logout,
  session
} from "./auth.controller.js";

import { validate } from "../../middlewares/validate.middleware.js";

import { loginSchema } from "./auth.validation.js";

import {
  requireAdmin,
  requireCsrf
} from "../../middlewares/auth.middleware.js";

import {
  loginLimiter
} from "../../middlewares/rateLimit.middleware.js";

const router = Router();

router.post(
  "/login",
  loginLimiter,
  validate(loginSchema),
  login
);

router.post(
  "/logout",
  requireAdmin,
  requireCsrf,
  logout
);

router.get(
  "/session",
  requireAdmin,
  session
);

export default router;