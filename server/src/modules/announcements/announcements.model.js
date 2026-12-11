import mongoose from "mongoose";

const announcementSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200
    },

    description: {
      type: String,
      maxlength: 5000
    },

    category: {
      type: String,
      enum: [
        "announcement",
        "holiday",
        "admission",
        "exam",
        "result",
        "circular",
        "other"
      ],
      default: "announcement"
    },

    publishedAt: {
      type: Date,
      default: Date.now
    },

    document: {
      url: String,
      publicId: String,
      format: String,
      resourceType: String
    },

    isPublished: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model(
  "Announcement",
  announcementSchema
);