import { Router } from 'express';
import { Team } from '../models/Team.js';
import { errorMessage } from '../utils/http.js';

const router = Router();

router.get('/', async (_req, res) => {
  try {
    const teams = await Team.find().populate('owner members').sort({ createdAt: -1 }).lean();
    res.json(teams);
  } catch (error) {
    res.status(500).json({ message: errorMessage(error) });
  }
});

router.post('/', async (req, res) => {
  try {
    const payload = {
      ...req.body,
      members: req.body.owner ? [req.body.owner] : [],
    };

    const team = await Team.create(payload);
    res.status(201).json(team);
  } catch (error) {
    res.status(400).json({ message: errorMessage(error) });
  }
});

router.post('/:teamId/members/:userId', async (req, res) => {
  try {
    const team = await Team.findByIdAndUpdate(
      req.params.teamId,
      { $addToSet: { members: req.params.userId } },
      { new: true },
    )
      .populate('owner members')
      .lean();

    if (!team) {
      res.status(404).json({ message: 'Team not found' });
      return;
    }

    res.json(team);
  } catch (error) {
    res.status(400).json({ message: errorMessage(error) });
  }
});

export default router;
