import multer from "multer";

import { env } from "../config/env.js";
import { ApiError } from "../utils/ApiError.js";

const allowedTypes = {
  image: [
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/avif"
  ],

  video: [
    "video/mp4",
    "video/webm",
    "video/quicktime"
  ],

  document: [
    "application/pdf",
    "image/jpeg",
    "image/png",
    "image/webp"
  ]
};

const upload = multer({
  storage: multer.memoryStorage(),

  limits: {
    fileSize: env.MAX_FILE_SIZE_MB * 1024 * 1024,
    files: 10
  },

  fileFilter(req, file, cb) {
    const category = req.uploadCategory || "image";

    if (
      !allowedTypes[category]?.includes(file.mimetype)
    ) {
      return cb(
        new ApiError(
          415,
          `Unsupported ${category} file type`
        )
      );
    }

    cb(null, true);
  }
});

export const uploadSingle = (
  category = "image",
  field = "file"
) => {
  return (req, res, next) => {
    req.uploadCategory = category;

    upload.single(field)(req, res, next);
  };
};

export const uploadMultipleImages = (
  field = "files",
  max = 10
) => {
  return (req, res, next) => {
    req.uploadCategory = "image";

    upload.array(field, max)(req, res, next);
  };
};