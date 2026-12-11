import { Router } from "express";

import {
  requireAdmin
} from "../../middlewares/auth.middleware.js";

import {
  getStats
} from "./dashboard.controller.js";

const router = Router();

router.get(
  "/stats",
  requireAdmin,
  getStats
);

export default router;