import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import multer from 'multer';
import analyzeRoute from './routes/analyze.js';
import historyRoute from './routes/history.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Set up MongoDB connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ai-resume-analyzer')
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.error('MongoDB connection error:', err));

// Basic route
app.get('/', (req, res) => {
  res.send('AI Resume Analyzer API is running...');
});

app.use('/api/analyze', analyzeRoute);
app.use('/api/history', historyRoute);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
