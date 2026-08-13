import mongoose, { Schema, Types } from 'mongoose';

export interface IWorkoutSuggestion {
  user: Types.ObjectId;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedDurationMin: number;
  tags: string[];
  reason: string;
}

const workoutSuggestionSchema = new Schema<IWorkoutSuggestion>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    difficulty: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      default: 'beginner',
    },
    estimatedDurationMin: { type: Number, required: true, min: 5 },
    tags: { type: [String], default: [] },
    reason: { type: String, default: '' },
  },
  {
    timestamps: true,
  },
);

export const WorkoutSuggestion = mongoose.model<IWorkoutSuggestion>(
  'WorkoutSuggestion',
  workoutSuggestionSchema,
);
