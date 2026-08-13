import { Router } from 'express';
import { Activity } from '../models/Activity.js';
import { errorMessage } from '../utils/http.js';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const { userId, teamId } = req.query;
    const filter: Record<string, unknown> = {};

    if (typeof userId === 'string' && userId) {
      filter.user = userId;
    }

    if (typeof teamId === 'string' && teamId) {
      filter.team = teamId;
    }

    const activities = await Activity.find(filter)
      .populate('user team')
      .sort({ performedAt: -1 })
      .lean();

    res.json(activities);
  } catch (error) {
    res.status(500).json({ message: errorMessage(error) });
  }
});

router.post('/', async (req, res) => {
  try {
    const activity = await Activity.create(req.body);
    res.status(201).json(activity);
  } catch (error) {
    res.status(400).json({ message: errorMessage(error) });
  }
});

export default router;
