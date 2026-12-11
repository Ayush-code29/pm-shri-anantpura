import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const listRecords = (
  Model,
  { publicOnly = false } = {}
) => {
  return asyncHandler(async (req, res) => {
    const page = Math.max(
      1,
      Number(req.query.page) || 1
    );

    const limit = Math.min(
      100,
      Math.max(1, Number(req.query.limit) || 20)
    );

    const filter = publicOnly
      ? { isPublished: true }
      : {};

    if (req.query.category) {
      filter.category = req.query.category;
    }

    const [items, total] = await Promise.all([
      Model.find(filter)
        .sort({ order: 1, createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),

      Model.countDocuments(filter)
    ]);

    res.status(200).json(
      new ApiResponse(
        200,
        items,
        "Records fetched successfully",
        {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        }
      )
    );
  });
};

export const getRecord = (
  Model,
  { publicOnly = true } = {}
) => {
  return asyncHandler(async (req, res) => {
    const filter = {
      _id: req.params.id
    };

    if (publicOnly) {
      filter.isPublished = true;
    }

    const item = await Model.findOne(filter).lean();

    if (!item) {
      throw new ApiError(404, "Record not found");
    }

    res.status(200).json(
      new ApiResponse(200, item)
    );
  });
};

export const createRecord = (Model) => {
  return asyncHandler(async (req, res) => {
    const item = await Model.create(req.body);

    res.status(201).json(
      new ApiResponse(
        201,
        item,
        "Record created successfully"
      )
    );
  });
};

export const updateRecord = (Model) => {
  return asyncHandler(async (req, res) => {
    const item = await Model.findByIdAndUpdate(
      req.params.id,
      {
        $set: req.body
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!item) {
      throw new ApiError(404, "Record not found");
    }

    res.status(200).json(
      new ApiResponse(
        200,
        item,
        "Record updated successfully"
      )
    );
  });
};

export const deleteRecord = (Model) => {
  return asyncHandler(async (req, res) => {
    const item = await Model.findByIdAndDelete(
      req.params.id
    );

    if (!item) {
      throw new ApiError(404, "Record not found");
    }

    res.status(200).json(
      new ApiResponse(
        200,
        { id: item._id },
        "Record deleted successfully"
      )
    );
  });
};