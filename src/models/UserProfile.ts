import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const userProfileSchema = new Schema({
  userId: { type: String, required: true, unique: true, index: true },
  fullName: { type: String, trim: true, maxlength: 100, default: "" },
  phone: { type: String, trim: true, maxlength: 30, default: "" },
  location: { type: String, trim: true, maxlength: 100, default: "Bangladesh" },
  headline: { type: String, trim: true, maxlength: 160, default: "" },
  skills: { type: [String], default: [] },
}, { timestamps: true, versionKey: false });

export type UserProfileDocument = InferSchemaType<typeof userProfileSchema>;
export const UserProfile = (mongoose.models.UserProfile as Model<UserProfileDocument>) ||
  mongoose.model<UserProfileDocument>("UserProfile", userProfileSchema);
