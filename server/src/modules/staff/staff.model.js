import mongoose from "mongoose";

const staffSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120
    },

    designation: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120
    },

    subject: {
      type: String,
      maxlength: 100
    },

    department: {
      type: String,
      maxlength: 100
    },

    bio: {
      type: String,
      maxlength: 1000
    },

    photo: {
      url: String,
      publicId: String,
      resourceType: String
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
  "Staff",
  staffSchema
);