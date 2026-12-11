import { Router } from "express";

import {
  requireAdmin,
  requireCsrf
} from "../../middlewares/auth.middleware.js";

import {
  uploadSingle
} from "../../middlewares/upload.middleware.js";

import {
  uploadBuffer,
  deleteCloudinaryAsset
} from "../../utils/cloudinaryUpload.js";

import {
  asyncHandler
} from "../../utils/asyncHandler.js";

import { ApiError } from "../../utils/ApiError.js";

import {
  listRecords,
  getRecord,
  createRecord,
  updateRecord,
  deleteRecord
} from "../_crud.js";

import Announcement from "./announcements.model.js";

const router = Router();

const attachDocument = asyncHandler(
  async (req, res, next) => {
    if (!req.file) {
      return next();
    }

    const isPdf =
      req.file.mimetype === "application/pdf";

    const asset = await uploadBuffer(
      req.file,
      "announcements",
      isPdf ? "raw" : "image"
    );

    req.body.document = {
      ...asset,
      format: isPdf
        ? "pdf"
        : req.file.mimetype.split("/")[1]
    };

    next();
  }
);

// Public published announcements
router.get(
  "/",
  listRecords(Announcement, {
    publicOnly: true
  })
);

// Admin listing
router.get(
  "/manage",
  requireAdmin,
  listRecords(Announcement, {
    publicOnly: false
  })
);

router.get(
  "/manage/:id",
  requireAdmin,
  getRecord(Announcement, {
    publicOnly: false
  })
);

router.get(
  "/:id",
  getRecord(Announcement)
);

// Create
router.post(
  "/",
  requireAdmin,
  requireCsrf,
  uploadSingle("document"),
  attachDocument,
  createRecord(Announcement)
);

// Update
router.patch(
  "/:id",
  requireAdmin,
  requireCsrf,
  uploadSingle("document"),
  attachDocument,
  updateRecord(Announcement)
);

// Delete
router.delete(
  "/:id",
  requireAdmin,
  requireCsrf,
  asyncHandler(async (req, res, next) => {
    const item = await Announcement.findById(
      req.params.id
    );

    if (!item) {
      throw new ApiError(
        404,
        "Announcement not found"
      );
    }

    if (item.document?.publicId) {
      await deleteCloudinaryAsset(
        item.document.publicId,
        item.document.resourceType || "raw"
      );
    }

    next();
  }),
  deleteRecord(Announcement)
);

export default router;