import { Router } from "express";

import multer from "multer";

import {
  getSchool,
  updateSchool
} from "./school.controller.js";

import {
  requireAdmin,
  requireCsrf
} from "../../middlewares/auth.middleware.js";

import { env } from "../../config/env.js";

import { ApiError } from "../../utils/ApiError.js";

const router = Router();

const allowedImages = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif"
];

const upload = multer({
  storage: multer.memoryStorage(),

  limits: {
    fileSize: env.MAX_FILE_SIZE_MB * 1024 * 1024,
    files: 2
  },

  fileFilter(req, file, cb) {
    if (!allowedImages.includes(file.mimetype)) {
      return cb(
        new ApiError(415, "Only image files allowed")
      );
    }

    cb(null, true);
  }
}).fields([
  {
    name: "aboutImage",
    maxCount: 1
  },
  {
    name: "logo",
    maxCount: 1
  }
]);

router.get("/", getSchool);

router.patch(
  "/",
  requireAdmin,
  requireCsrf,
  upload,
  updateSchool
);

export default router;