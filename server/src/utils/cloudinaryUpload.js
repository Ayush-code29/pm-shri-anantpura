import {
  cloudinary,
  cloudinaryConfigured
} from "../config/cloudinary.js";

import { ApiError } from "./ApiError.js";

export const uploadBuffer = async (
  file,
  folder,
  resourceType = "image"
) => {
  if (!cloudinaryConfigured) {
    throw new ApiError(
      503,
      "Cloudinary is not configured"
    );
  }

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: `school-website/${folder}`,
        resource_type: resourceType
      },
      (error, result) => {
        if (error) {
          return reject(
            new ApiError(
              502,
              "Cloudinary upload failed"
            )
          );
        }

        resolve({
          url: result.secure_url,
          publicId: result.public_id,
          resourceType: result.resource_type,
          format: result.format,
          bytes: result.bytes
        });
      }
    );

    stream.end(file.buffer);
  });
};

export const deleteCloudinaryAsset = async (
  publicId,
  resourceType = "image"
) => {
  if (!publicId || !cloudinaryConfigured) {
    return;
  }

  await cloudinary.uploader.destroy(
    publicId,
    {
      resource_type: resourceType,
      invalidate: true
    }
  );
};