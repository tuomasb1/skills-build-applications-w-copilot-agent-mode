import mongoose, { Schema, Types } from 'mongoose';

export interface IActivity {
  user: Types.ObjectId;
  team?: Types.ObjectId;
  type: 'run' | 'cycle' | 'swim' | 'strength' | 'yoga' | 'hiit' | 'walk';
  durationMin: number;
  caloriesBurned: number;
  distanceKm?: number;
  performedAt: Date;
}

const activitySchema = new Schema<IActivity>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    team: { type: Schema.Types.ObjectId, ref: 'Team' },
    type: {
      type: String,
      enum: ['run', 'cycle', 'swim', 'strength', 'yoga', 'hiit', 'walk'],
      required: true,
    },
    durationMin: { type: Number, required: true, min: 1 },
    caloriesBurned: { type: Number, required: true, min: 0 },
    distanceKm: { type: Number, min: 0 },
    performedAt: { type: Date, default: Date.now },
  },
  {
    timestamps: true,
  },
);

export const Activity = mongoose.model<IActivity>('Activity', activitySchema);
