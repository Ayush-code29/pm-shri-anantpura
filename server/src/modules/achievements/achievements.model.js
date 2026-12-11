import mongoose from "mongoose";

const achievementSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 180
    },

    description: {
      type: String,
      maxlength: 3000
    },

    category: {
      type: String,
      enum: [
        "academic",
        "sports",
        "cultural",
        "award",
        "other"
      ],
      default: "other"
    },

    achievedAt: Date,

    media: {
      url: String,
      publicId: String,
      resourceType: String
    },

    isPublished: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model(
  "Achievement",
  achievementSchema
);