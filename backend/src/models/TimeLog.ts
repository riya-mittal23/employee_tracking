import mongoose, { Schema, Document } from 'mongoose';

export interface ITimeLog extends Document {
  userId: mongoose.Types.ObjectId;
  projectId: mongoose.Types.ObjectId;
  taskId: mongoose.Types.ObjectId;
  startTime: Date;
  endTime?: Date;
  duration?: number; // in seconds
  activityPercentage?: number;
  idleDuration?: number; // in seconds
  sessionSource: 'desktop' | 'sync';
  deviceId?: string;
  uploadedAt: Date;
}

const TimeLogSchema: Schema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    projectId: { type: Schema.Types.ObjectId, ref: 'Project', required: true },
    taskId: { type: Schema.Types.ObjectId, ref: 'Task', required: true },
    startTime: { type: Date, required: true },
    endTime: { type: Date },
    duration: { type: Number },
    activityPercentage: { type: Number },
    idleDuration: { type: Number },
    sessionSource: { type: String, enum: ['desktop', 'sync'], default: 'desktop' },
    deviceId: { type: String },
    uploadedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

TimeLogSchema.index({ userId: 1, startTime: -1 });
TimeLogSchema.index({ projectId: 1, startTime: -1 });

export default mongoose.model<ITimeLog>('TimeLog', TimeLogSchema);
