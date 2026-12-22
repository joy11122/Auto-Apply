import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const resumeSchema = new Schema({
  userId: { type: String, required: true, index: true },
  originalName: { type: String, required: true, maxlength: 180 },
  objectKey: { type: String, required: true, unique: true },
  contentType: { type: String, required: true, enum: ["application/pdf", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"] },
  size: { type: Number, required: true, min: 1, max: 5 * 1024 * 1024 },
  status: { type: String, enum: ["uploaded", "parsed"], default: "uploaded" },
}, { timestamps: true, versionKey: false });

resumeSchema.index({ userId: 1, createdAt: -1 });
export type ResumeDocument = InferSchemaType<typeof resumeSchema>;
export const Resume = (mongoose.models.Resume as Model<ResumeDocument>) ||
  mongoose.model<ResumeDocument>("Resume", resumeSchema);
