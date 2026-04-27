import mongoose, { Schema, Document } from 'mongoose';

export interface IActivitySnapshot extends Document {
  userId: mongoose.Types.ObjectId;
  windowStart: Date;
  windowEnd: Date;
  activeSeconds: number;
  idleSeconds: number;
  classification: 'Active' | 'Idle' | 'Away';
  uploadedAt: Date;
}

const ActivitySnapshotSchema: Schema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    windowStart: { type: Date, required: true },
    windowEnd: { type: Date, required: true },
    activeSeconds: { type: Number, required: true },
    idleSeconds: { type: Number, required: true },
    classification: { type: String, enum: ['Active', 'Idle', 'Away'], required: true },
    uploadedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model<IActivitySnapshot>('ActivitySnapshot', ActivitySnapshotSchema);
