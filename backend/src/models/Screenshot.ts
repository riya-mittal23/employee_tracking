import mongoose, { Schema, Document } from 'mongoose';

export interface IScreenshot extends Document {
  userId: mongoose.Types.ObjectId;
  projectId: mongoose.Types.ObjectId;
  taskId: mongoose.Types.ObjectId;
  imageUrl: string;
  thumbnailUrl: string;
  activityPct: number;
  timestamp: Date;
  deviceId?: string;
  isBlurred: boolean;
  uploadedAt: Date;
}

const ScreenshotSchema: Schema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    projectId: { type: Schema.Types.ObjectId, ref: 'Project', required: true },
    taskId: { type: Schema.Types.ObjectId, ref: 'Task', required: true },
    imageUrl: { type: String, required: true },
    thumbnailUrl: { type: String, required: true },
    activityPct: { type: Number, required: true },
    timestamp: { type: Date, required: true },
    deviceId: { type: String },
    isBlurred: { type: Boolean, default: false },
    uploadedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

ScreenshotSchema.index({ userId: 1, timestamp: -1 });
ScreenshotSchema.index({ projectId: 1, timestamp: -1 });

export default mongoose.model<IScreenshot>('Screenshot', ScreenshotSchema);
