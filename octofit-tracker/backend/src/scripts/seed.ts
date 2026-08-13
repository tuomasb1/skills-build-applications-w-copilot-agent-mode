import { connectDatabase, disconnectDatabase } from '../config/database.js';
import { User } from '../models/User.js';
import { Team } from '../models/Team.js';
import { Activity } from '../models/Activity.js';
import { LeaderboardEntry } from '../models/LeaderboardEntry.js';
import { WorkoutSuggestion } from '../models/WorkoutSuggestion.js';

/**
 * Test data seed description: seed the octofit_db database with test data.
 */
async function seedDatabase() {
  try {
    await connectDatabase();

    console.log('Starting database seeding...');

    await Promise.all([
      WorkoutSuggestion.deleteMany({}),
      LeaderboardEntry.deleteMany({}),
      Activity.deleteMany({}),
      Team.deleteMany({}),
      User.deleteMany({}),
    ]);

    const users = await User.insertMany([
      {
        username: 'alex_runner',
        email: 'alex@example.com',
        fitnessLevel: 'intermediate',
        goals: ['Run 10K', 'Improve endurance'],
      },
      {
        username: 'sam_lifter',
        email: 'sam@example.com',
        fitnessLevel: 'advanced',
        goals: ['Increase squat PR', 'Build muscle'],
      },
    ]);

    const [alex, sam] = users;

    const teams = await Team.insertMany([
      {
        name: 'Morning Crushers',
        description: 'Early risers training crew',
        owner: alex._id,
        members: [alex._id, sam._id],
      },
    ]);

    const [morningCrushers] = teams;

    await Activity.insertMany([
      {
        user: alex._id,
        team: morningCrushers._id,
        type: 'run',
        durationMin: 45,
        caloriesBurned: 520,
        distanceKm: 8.2,
        performedAt: new Date(),
      },
      {
        user: sam._id,
        team: morningCrushers._id,
        type: 'strength',
        durationMin: 60,
        caloriesBurned: 430,
        performedAt: new Date(),
      },
    ]);

    await LeaderboardEntry.insertMany([
      {
        user: alex._id,
        team: morningCrushers._id,
        score: 1450,
        period: 'weekly',
      },
      {
        user: sam._id,
        team: morningCrushers._id,
        score: 1320,
        period: 'weekly',
      },
    ]);

    await WorkoutSuggestion.insertMany([
      {
        user: alex._id,
        title: 'Tempo Run Builder',
        description: '5 min warm-up, 25 min tempo run, 10 min cool-down walk.',
        difficulty: 'intermediate',
        estimatedDurationMin: 40,
        tags: ['cardio', 'running', 'endurance'],
        reason: 'Supports your 10K goal with threshold training.',
      },
      {
        user: sam._id,
        title: 'Strength Progression Circuit',
        description: 'Back squats, Romanian deadlifts, split squats, and planks.',
        difficulty: 'advanced',
        estimatedDurationMin: 55,
        tags: ['strength', 'legs', 'core'],
        reason: 'Focused lower-body session for your PR target.',
      },
    ]);

    console.log('✓ Database seeding complete');
    await disconnectDatabase();
  } catch (error) {
    console.error('✗ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
