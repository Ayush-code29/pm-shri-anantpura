import SchoolProfile from "./school.model.js";

import { asyncHandler } from "../../utils/asyncHandler.js";

import { ApiResponse } from "../../utils/ApiResponse.js";

import { uploadBuffer } from "../../utils/cloudinaryUpload.js";

export const getSchool = asyncHandler(
  async (req, res) => {
    const data = await SchoolProfile.findOne({
      key: "main"
    }).lean();

    res.status(200).json(
      new ApiResponse(
        200,
        data,
        "School profile fetched"
      )
    );
  }
);

export const updateSchool = asyncHandler(
  async (req, res) => {
    const update = { ...req.body };

    if (req.files?.aboutImage?.[0]) {
      update.aboutImage = await uploadBuffer(
        req.files.aboutImage[0],
        "school/about"
      );
    }

    if (req.files?.logo?.[0]) {
      update.logo = await uploadBuffer(
        req.files.logo[0],
        "school/logo"
      );
    }

    const data = await SchoolProfile.findOneAndUpdate(
      { key: "main" },
      { $set: update },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true
      }
    );

    res.status(200).json(
      new ApiResponse(
        200,
        data,
        "School profile updated"
      )
    );
  }
);