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

import GalleryItem from "./gallery.model.js";

const router = Router();

const uploadGalleryMedia = asyncHandler(
  async (req, res, next) => {
    if (!req.file) {
      throw new ApiError(
        400,
        "Gallery media file is required"
      );
    }

    const isVideo = req.file.mimetype.startsWith(
      "video/"
    );

    const type = isVideo ? "video" : "image";

    const asset = await uploadBuffer(
      req.file,
      "gallery",
      type
    );

    req.body.type = type;
    req.body.media = asset;

    next();
  }
);

// Public routes
router.get(
  "/",
  listRecords(GalleryItem, {
    publicOnly: true
  })
);

// Admin listing
router.get(
  "/manage",
  requireAdmin,
  listRecords(GalleryItem, {
    publicOnly: false
  })
);

router.get(
  "/manage/:id",
  requireAdmin,
  getRecord(GalleryItem, {
    publicOnly: false
  })
);

router.get(
  "/:id",
  getRecord(GalleryItem)
);

// Create image/video
router.post(
  "/",
  requireAdmin,
  requireCsrf,
  (req, res, next) => {
    const type = req.get("X-Upload-Type");

    if (!["image", "video"].includes(type)) {
      return next(
        new ApiError(
          400,
          "X-Upload-Type must be image or video"
        )
      );
    }

    uploadSingle(type)(req, res, next);
  },
  uploadGalleryMedia,
  createRecord(GalleryItem)
);

// Update
router.patch(
  "/:id",
  requireAdmin,
  requireCsrf,
  (req, res, next) => {
    const type = req.get("X-Upload-Type") || "image";

    if (!["image", "video"].includes(type)) {
      return next(
        new ApiError(400, "Invalid media type")
      );
    }

    uploadSingle(type)(req, res, next);
  },
  asyncHandler(async (req, res, next) => {
    if (req.file) {
      const isVideo = req.file.mimetype.startsWith(
        "video/"
      );

      const type = isVideo ? "video" : "image";

      req.body.type = type;

      req.body.media = await uploadBuffer(
        req.file,
        "gallery",
        type
      );
    }

    next();
  }),
  updateRecord(GalleryItem)
);

// Delete
router.delete(
  "/:id",
  requireAdmin,
  requireCsrf,
  asyncHandler(async (req, res, next) => {
    const item = await GalleryItem.findById(
      req.params.id
    );

    if (!item) {
      throw new ApiError(404, "Gallery item not found");
    }

    if (item.media?.publicId) {
      await deleteCloudinaryAsset(
        item.media.publicId,
        item.media.resourceType || item.type
      );
    }

    next();
  }),
  deleteRecord(GalleryItem)
);

export default router;