import express from 'express';
import multer from 'multer';
import { extractTextFromPDF } from '../services/pdfService.js';
import { analyzeResume } from '../services/aiService.js';
import ResumeHistory from '../models/ResumeHistory.js';

const router = express.Router();

const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

router.post('/', upload.single('resume'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }
    
    const { jobDescription } = req.body;
    
    // 1. Extract text
    const resumeText = await extractTextFromPDF(req.file.buffer);
    
    // 2. Analyze via AI
    const analysisInfo = await analyzeResume(resumeText, jobDescription);
    
    // 3. Save to History (Optional based on user)
    const historyRecord = await ResumeHistory.create({
      fileName: req.file.originalname,
      jobDescription,
      analysisResult: analysisInfo
    });

    res.json({
      success: true,
      data: analysisInfo,
      historyId: historyRecord._id
    });
  } catch (error) {
    console.error('Analyze Route Error:', error);
    res.status(500).json({ error: 'Failed to analyze resume' });
  }
});

export default router;
