import mongoose, { Schema, Types } from 'mongoose';

export interface ILeaderboardEntry {
  user: Types.ObjectId;
  team?: Types.ObjectId;
  score: number;
  period: 'weekly' | 'monthly' | 'all-time';
}

const leaderboardEntrySchema = new Schema<ILeaderboardEntry>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    team: { type: Schema.Types.ObjectId, ref: 'Team' },
    score: { type: Number, required: true, min: 0 },
    period: {
      type: String,
      enum: ['weekly', 'monthly', 'all-time'],
      default: 'weekly',
    },
  },
  {
    timestamps: true,
  },
);

export const LeaderboardEntry = mongoose.model<ILeaderboardEntry>(
  'LeaderboardEntry',
  leaderboardEntrySchema,
);
