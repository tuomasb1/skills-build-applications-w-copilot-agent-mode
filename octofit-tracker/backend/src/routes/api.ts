import { Router } from 'express';
import { createHealthRouter } from './health.js';
import usersRouter from './users.js';
import teamsRouter from './teams.js';
import activitiesRouter from './activities.js';
import leaderboardRouter from './leaderboard.js';
import workoutsRouter from './workouts.js';

export function createApiRouter(baseUrl: string): Router {
  const router = Router();

  router.use('/health', createHealthRouter(baseUrl));
  router.use('/users', usersRouter);
  router.use('/teams', teamsRouter);
  router.use('/activities', activitiesRouter);
  router.use('/leaderboard', leaderboardRouter);
  router.use('/workouts', workoutsRouter);

  return router;
}
