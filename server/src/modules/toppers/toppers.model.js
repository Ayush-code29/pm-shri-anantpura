import mongoose from "mongoose";

const topperSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100
    },

    className: {
      type: String,
      required: true,
      maxlength: 30
    },

    examYear: {
      type: Number,
      required: true,
      min: 2000,
      max: 2100
    },

    percentage: {
      type: Number,
      min: 0,
      max: 100
    },

    marks: {
      type: String,
      maxlength: 40
    },

    achievement: {
      type: String,
      maxlength: 1000
    },

    photo: {
      url: String,
      publicId: String,
      resourceType: String
    },

    consentConfirmed: {
      type: Boolean,
      default: false,
      required: true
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

topperSchema.pre("validate", function (next) {
  if (
    this.isPublished &&
    !this.consentConfirmed
  ) {
    return next(
      new Error(
        "Consent is required before publishing student details"
      )
    );
  }

  next();
});

export default mongoose.model(
  "Topper",
  topperSchema
);