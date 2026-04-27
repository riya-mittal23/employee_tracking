import mongoose, { Schema, Document } from 'mongoose';

export enum ProjectStatus {
  ACTIVE = 'active',
  PAUSED = 'paused',
  COMPLETED = 'completed',
}

export interface IProject extends Document {
  name: string;
  description: string;
  colorTag: string;
  status: ProjectStatus;
  deadline?: Date;
  assignedLeads: mongoose.Types.ObjectId[];
  assignedEmployees: mongoose.Types.ObjectId[];
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const ProjectSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    description: { type: String },
    colorTag: { type: String, default: '#3b82f6' },
    status: { type: String, enum: Object.values(ProjectStatus), default: ProjectStatus.ACTIVE },
    deadline: { type: Date },
    assignedLeads: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    assignedEmployees: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
);

export default mongoose.model<IProject>('Project', ProjectSchema);
