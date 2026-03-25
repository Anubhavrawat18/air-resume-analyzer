import express from 'express';
import ResumeHistory from '../models/ResumeHistory.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const history = await ResumeHistory.find().sort({ createdAt: -1 });
    res.json({ success: true, data: history });
  } catch (error) {
    console.error('History API error:', error);
    res.status(500).json({ error: 'Failed to fetch resume history' });
  }
});

export default router;
