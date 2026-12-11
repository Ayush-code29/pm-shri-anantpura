import mongoose from "mongoose";

const schoolSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      default: "main",
      unique: true
    },

    name: {
      type: String,
      trim: true,
      maxlength: 180
    },

    introduction: {
      type: String,
      maxlength: 5000
    },

    history: {
      type: String,
      maxlength: 5000
    },

    vision: {
      type: String,
      maxlength: 3000
    },

    mission: {
      type: String,
      maxlength: 3000
    },

    address: {
      type: String,
      maxlength: 500
    },

    phone: {
      type: String,
      maxlength: 30
    },

    email: {
      type: String,
      maxlength: 180
    },

    mapUrl: String,

    logo: {
      url: String,
      publicId: String
    },

    aboutImage: {
      url: String,
      publicId: String
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model(
  "SchoolProfile",
  schoolSchema
);