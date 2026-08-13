import { Router } from 'express';
import { LeaderboardEntry } from '../models/LeaderboardEntry.js';
import { errorMessage } from '../utils/http.js';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const period = typeof req.query.period === 'string' ? req.query.period : 'weekly';

    const entries = await LeaderboardEntry.find({ period })
      .populate('user team')
      .sort({ score: -1 })
      .limit(50)
      .lean();

    res.json(entries);
  } catch (error) {
    res.status(500).json({ message: errorMessage(error) });
  }
});

router.post('/', async (req, res) => {
  try {
    const entry = await LeaderboardEntry.create(req.body);
    res.status(201).json(entry);
  } catch (error) {
    res.status(400).json({ message: errorMessage(error) });
  }
});

export default router;
