import { Router } from "express";

import {
  requireAdmin,
  requireCsrf
} from "../middlewares/auth.middleware.js";

import {
  uploadSingle
} from "../middlewares/upload.middleware.js";

import {
  uploadBuffer,
  deleteCloudinaryAsset
} from "../utils/cloudinaryUpload.js";

import { ApiError } from "../utils/ApiError.js";

import { asyncHandler } from "../utils/asyncHandler.js";

import {
  listRecords,
  getRecord,
  createRecord,
  updateRecord,
  deleteRecord
} from "./_crud.js";

const attachUpload = (
  folder,
  fileCategory,
  assetField
) => {
  return asyncHandler(async (req, res, next) => {
    if (!req.file) {
      return next();
    }

    const asset = await uploadBuffer(
      req.file,
      folder,
      fileCategory === "document" &&
      req.file.mimetype === "application/pdf"
        ? "raw"
        : "image"
    );

    req.body[assetField] = asset;

    next();
  });
};

export const createContentRouter = (
  Model,
  {
    folder,
    fileCategory = "image",
    assetField = "media",
    allowNoFile = true
  }
) => {
  const router = Router();

  // Public: only published records
  router.get(
    "/",
    listRecords(Model, { publicOnly: true })
  );

  // Admin: all records, including unpublished
  router.get(
    "/manage",
    requireAdmin,
    listRecords(Model, { publicOnly: false })
  );

  router.get(
    "/manage/:id",
    requireAdmin,
    getRecord(Model, { publicOnly: false })
  );

  router.get(
    "/:id",
    getRecord(Model, { publicOnly: true })
  );

  // Create
  router.post(
    "/",
    requireAdmin,
    requireCsrf,
    uploadSingle(fileCategory),
    asyncHandler(async (req, res, next) => {
      if (!req.file && !allowNoFile) {
        throw new ApiError(400, "File is required");
      }

      next();
    }),
    attachUpload(folder, fileCategory, assetField),
    createRecord(Model)
  );

  // Update
  router.patch(
    "/:id",
    requireAdmin,
    requireCsrf,
    uploadSingle(fileCategory),
    attachUpload(folder, fileCategory, assetField),
    updateRecord(Model)
  );

  // Delete
  router.delete(
    "/:id",
    requireAdmin,
    requireCsrf,
    asyncHandler(async (req, res, next) => {
      const item = await Model.findById(req.params.id);

      if (!item) {
        throw new ApiError(404, "Record not found");
      }

      req.recordToDelete = item;

      next();
    }),
    asyncHandler(async (req, res, next) => {
      const item = req.recordToDelete;

      const asset =
        item[assetField] ||
        item.media ||
        item.photo ||
        item.document;

      if (asset?.publicId) {
        await deleteCloudinaryAsset(
          asset.publicId,
          asset.resourceType || "image"
        );
      }

      next();
    }),
    deleteRecord(Model)
  );

  return router;
};