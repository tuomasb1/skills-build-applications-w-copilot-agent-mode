import { Router } from 'express';
import { WorkoutSuggestion } from '../models/WorkoutSuggestion.js';
import { errorMessage } from '../utils/http.js';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const userId = typeof req.query.userId === 'string' ? req.query.userId : undefined;

    const filter = userId ? { user: userId } : {};
    const suggestions = await WorkoutSuggestion.find(filter)
      .populate('user')
      .sort({ createdAt: -1 })
      .lean();

    res.json(suggestions);
  } catch (error) {
    res.status(500).json({ message: errorMessage(error) });
  }
});

router.post('/', async (req, res) => {
  try {
    const suggestion = await WorkoutSuggestion.create(req.body);
    res.status(201).json(suggestion);
  } catch (error) {
    res.status(400).json({ message: errorMessage(error) });
  }
});

export default router;
