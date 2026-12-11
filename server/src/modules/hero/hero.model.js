import mongoose from "mongoose";

const heroSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      trim: true,
      maxlength: 140
    },

    subtitle: {
      type: String,
      trim: true,
      maxlength: 300
    },

    altText: {
      type: String,
      trim: true,
      maxlength: 180
    },

    media: {
      url: {
        type: String,
        required: true
      },

      publicId: String,

      resourceType: {
        type: String,
        default: "image"
      }
    },

    order: {
      type: Number,
      default: 0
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
  "HeroSlide",
  heroSchema
);