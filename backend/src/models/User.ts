import mongoose, { Schema, Document } from 'mongoose';

export enum UserRole {
  ADMIN = 'admin',
  LEAD = 'lead',
  EMPLOYEE = 'employee',
}

export interface IUser extends Document {
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  teamLeadId?: mongoose.Types.ObjectId;
  isActive: boolean;
  consentGiven: boolean;
  consentTimestamp?: Date;
  lastSeenAt?: Date;
  deviceId?: string;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: Object.values(UserRole), default: UserRole.EMPLOYEE },
    teamLeadId: { type: Schema.Types.ObjectId, ref: 'User' },
    isActive: { type: Boolean, default: true },
    consentGiven: { type: Boolean, default: false },
    consentTimestamp: { type: Date },
    lastSeenAt: { type: Date },
    deviceId: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model<IUser>('User', UserSchema);
