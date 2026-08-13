import mongoose, { Schema, Types } from 'mongoose';

export interface ITeam {
  name: string;
  description: string;
  owner: Types.ObjectId;
  members: Types.ObjectId[];
}

const teamSchema = new Schema<ITeam>(
  {
    name: { type: String, required: true, unique: true, trim: true },
    description: { type: String, default: '', trim: true },
    owner: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    members: [{ type: Schema.Types.ObjectId, ref: 'User' }],
  },
  {
    timestamps: true,
  },
);

export const Team = mongoose.model<ITeam>('Team', teamSchema);
