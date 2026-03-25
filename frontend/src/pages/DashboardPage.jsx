import { useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, Tooltip as RechartsTooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { CheckCircle, AlertTriangle, Lightbulb, ChevronLeft } from 'lucide-react';

const DashboardPage = () => {
  const location = useLocation();
  const data = location.state?.analysisData;

  if (!data) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <h2 className="text-2xl font-bold mb-4">No analysis data found</h2>
        <Link to="/upload" className="text-primary hover:underline flex items-center gap-2">
          <ChevronLeft className="w-4 h-4" /> Go back to upload
        </Link>
      </div>
    );
  }

  const {
    name, email, skills, experience, education, projects,
    resumeScore, atsCompatibilityScore, skillMatchPercentage,
    strengths, weaknesses, missingKeywords, improvementSuggestions
  } = data;

  const scoreData = [
    { name: 'Score', value: resumeScore },
    { name: 'Remaining', value: 100 - resumeScore }
  ];
  
  const atsData = [
    { name: 'ATS', value: atsCompatibilityScore },
    { name: 'Remaining', value: 100 - atsCompatibilityScore }
  ];

  const matchData = [
    { name: 'Match', value: skillMatchPercentage },
    { name: 'Remaining', value: 100 - (skillMatchPercentage || 0) }
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="flex justify-between items-center border-b border-card pb-6">
        <div>
          <h1 className="text-3xl font-bold">{name || 'Resume Analysis'}</h1>
          <p className="text-gray-400">{email || 'Completed by AI Analyzer'}</p>
        </div>
        <Link to="/upload" className="text-gray-400 hover:text-white flex items-center gap-2 transition-colors">
          <ChevronLeft className="w-4 h-4" /> New Upload
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ScoreCard title="Overall Score" data={scoreData} score={resumeScore} color="#10b981" />
        <ScoreCard title="ATS Compatibility" data={atsData} score={atsCompatibilityScore} color="#3b82f6" />
        <ScoreCard title="Job Match" data={matchData} score={skillMatchPercentage || 0} color="#8b5cf6" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card rounded-2xl p-6 border border-gray-800">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-primary">
            <CheckCircle className="w-5 h-5" /> Strengths
          </h3>
          <ul className="space-y-3">
            {strengths?.map((s, i) => (
              <motion.li key={i} initial={{opacity:0, x:-10}} animate={{opacity:1, x:0}} transition={{delay: i*0.1}} className="flex gap-3 text-gray-300">
                <span className="text-primary mt-1">•</span>{s}
              </motion.li>
            ))}
          </ul>
        </div>
        
        <div className="bg-card rounded-2xl p-6 border border-gray-800">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-red-400">
            <AlertTriangle className="w-5 h-5" /> Areas to Improve
          </h3>
          <ul className="space-y-3">
            {weaknesses?.map((w, i) => (
              <motion.li key={i} initial={{opacity:0, x:-10}} animate={{opacity:1, x:0}} transition={{delay: i*0.1}} className="flex gap-3 text-gray-300">
                <span className="text-red-400 mt-1">•</span>{w}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bg-card rounded-2xl p-8 border border-gray-800">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-yellow-400">
          <Lightbulb className="w-6 h-6" /> Actionable Suggestions
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
           {improvementSuggestions?.map((s, i) => (
              <div key={i} className="bg-background rounded-xl p-4 border border-gray-700/50 hover:border-yellow-400/30 transition-colors">
                <p className="text-sm text-gray-200">{s}</p>
              </div>
            ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-card rounded-2xl p-6 border border-gray-800">
          <h3 className="text-xl font-bold mb-4">Detected Skills</h3>
          <div className="flex flex-wrap gap-2">
            {skills?.map((s, i) => (
              <span key={i} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm border border-primary/20">
                {s}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-card rounded-2xl p-6 border border-gray-800">
          <h3 className="text-xl font-bold mb-4 text-secondary">Missing Keywords</h3>
          <div className="flex flex-wrap gap-2">
            {missingKeywords?.length > 0 ? missingKeywords.map((k, i) => (
              <span key={i} className="px-3 py-1 bg-secondary/10 text-secondary rounded-full text-sm border border-secondary/20">
                {k}
              </span>
            )) : <p className="text-sm text-gray-400">No missing keywords detected!</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

const ScoreCard = ({ title, data, score, color }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-card p-6 rounded-2xl border border-gray-800 flex flex-col items-center shadow-lg"
  >
    <h3 className="text-gray-400 font-medium mb-4">{title}</h3>
    <div className="w-32 h-32 relative">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            innerRadius={45}
            outerRadius={60}
            startAngle={90}
            endAngle={-270}
            dataKey="value"
            stroke="none"
          >
            <Cell fill={color} />
            <Cell fill="#27272a" />
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex items-center justify-center flex-col">
        <span className="text-3xl font-bold text-white">{score}</span>
        <span className="text-xs text-gray-500">%</span>
      </div>
    </div>
  </motion.div>
);

export default DashboardPage;
