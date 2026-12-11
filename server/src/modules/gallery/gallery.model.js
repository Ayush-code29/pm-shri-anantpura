import mongoose from "mongoose";

const gallerySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      trim: true,
      maxlength: 180
    },

    caption: {
      type: String,
      maxlength: 1000
    },

    category: {
      type: String,
      enum: [
        "annual-function",
        "independence-day",
        "republic-day",
        "sports",
        "educational-trip",
        "science-exhibition",
        "cultural",
        "other"
      ],
      default: "other"
    },

    type: {
      type: String,
      enum: ["image", "video"],
      required: true
    },

    media: {
      url: {
        type: String,
        required: true
      },

      publicId: String,

      resourceType: String,

      format: String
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
  "GalleryItem",
  gallerySchema
);