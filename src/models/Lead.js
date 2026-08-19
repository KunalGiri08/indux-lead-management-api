import mongoose from "mongoose";

const leadSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true
    },
    phone: {
      type: String,
      trim: true,
      maxlength: 20
    },
    company: {
      type: String,
      trim: true,
      maxlength: 120
    },
    requirement: {
      type: String,
      required: true,
      trim: true,
      maxlength: 500
    },
    source: {
      type: String,
      enum: ["website", "referral", "social_media", "advertisement", "cold_call", "other"],
      default: "website"
    },
    status: {
      type: String,
      enum: ["new", "contacted", "qualified", "converted", "lost"],
      default: "new"
    },
    notes: {
      type: String,
      trim: true,
      maxlength: 2000
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
    }
  },
  { timestamps: true }
);

leadSchema.index({ email: 1 });
leadSchema.index({ status: 1 });
leadSchema.index({ source: 1 });
leadSchema.index({ createdAt: -1 });

export default mongoose.model("Lead", leadSchema);