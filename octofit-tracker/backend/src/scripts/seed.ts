import { connectDatabase, disconnectDatabase } from '../config/database.js';

/**
 * Seed the octofit-tracker database with test data
 */
async function seedDatabase() {
  try {
    await connectDatabase();

    console.log('Starting database seeding...');

    // TODO: Add seed data for users, teams, activities, leaderboard, and workouts

    console.log('✓ Database seeding complete');
    await disconnectDatabase();
  } catch (error) {
    console.error('✗ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
