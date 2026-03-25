# AI Resume Analyzer

A stunning, full-stack AI Resume Analyzer designed as a portfolio-quality SaaS product. Upload a resume, optionally add a job description, and get instant, actionable AI feedback leveraging Google's Gemini LLM.

## Features
- **Stunning UI**: Dark-themed, glassmorphism UI powered by TailwindCSS and Framer Motion.
- **AI-Powered Analysis**: Extracts text from PDFs and scores it based on ATS compatibility, skill matching, strengths, and weaknesses.
- **Visual Analytics**: Interactive Recharts components visualizing resume scores and keyword matches.
- **Robust Backend**: Built on Node.js and Express with modular architecture.
- **Resume History**: Stores previous analyses in MongoDB so you can track your improvements over time.

## Tech Stack
- **Frontend**: React (Vite), TailwindCSS, Framer Motion, Recharts, React Dropzone.
- **Backend**: Node.js, Express, MongoDB, Mongoose, Multer, pdf-parse.
- **AI**: @google/generative-ai (Gemini 1.5).

## Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB connection string (local or Atlas)
- Google Gemini API Key

### Backend Setup
1. Navigate to the backend directory:
   \`\`\`bash
   cd backend
   \`\`\`
2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`
3. Create a \`.env\` file in the \`backend\` root and add:
   \`\`\`env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/ai-resume-analyzer
   GEMINI_API_KEY=your_gemini_api_key_here
   \`\`\`
4. Run the development server:
   \`\`\`bash
   npm run dev
   \`\`\`
   *(Uses nodemon. Standard start: \`node server.js\`)*

### Frontend Setup
1. Navigate to the frontend directory:
   \`\`\`bash
   cd frontend
   \`\`\`
2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`
3. Run the development server:
   \`\`\`bash
   npm run dev
   \`\`\`

## Architecture
- \`/frontend/src/pages\` contains the core screens (Landing, Upload, Dashboard, History)
- \`/backend/services\` handles PDF extraction and AI LLM interaction
- \`/backend/routes\` handles REST boundaries.

## Future Improvements
- Add Auth integration (next-auth or Firebase) to protect user history.
- Add an AI Bullet Point Rewriter directly from the dashboard.
- Export analysis report as PDF.
