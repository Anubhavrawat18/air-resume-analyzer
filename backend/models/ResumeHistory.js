import mongoose from 'mongoose';

const resumeHistorySchema = new mongoose.Schema({
  fileName: { type: String, required: true },
  jobDescription: { type: String, default: '' },
  analysisResult: { type: Object, required: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('ResumeHistory', resumeHistorySchema);
