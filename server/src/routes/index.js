import { Router } from "express";

import authRoutes from "../modules/auth/auth.routes.js";

import heroRoutes from "../modules/hero/hero.routes.js";

import schoolRoutes from "../modules/school/school.routes.js";

import staffRoutes from "../modules/staff/staff.routes.js";

import achievementRoutes from "../modules/achievements/achievements.routes.js";

import galleryRoutes from "../modules/gallery/gallery.routes.js";

import topperRoutes from "../modules/toppers/toppers.routes.js";

import announcementRoutes from "../modules/announcements/announcements.routes.js";

import dashboardRoutes from "../modules/dashboard/dashboard.routes.js";

const router = Router();

// Health check
router.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "School API is healthy"
  });
});

// Authentication
router.use("/auth", authRoutes);

// Website content
router.use("/hero", heroRoutes);

router.use("/school", schoolRoutes);

router.use("/staff", staffRoutes);

router.use("/achievements", achievementRoutes);

router.use("/gallery", galleryRoutes);

router.use("/toppers", topperRoutes);

router.use("/announcements", announcementRoutes);

// Admin dashboard
router.use("/dashboard", dashboardRoutes);

export default router;