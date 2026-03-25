import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Zap, ShieldCheck } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh]">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-3xl"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 mb-8">
          <Sparkles className="w-4 h-4" />
          <span className="text-sm font-medium">Powered by Gemini AI</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
          Optimize your resume for the <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">
            modern job market
          </span>
        </h1>
        
        <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          Upload your resume and get an instant AI-powered analysis, ATS compatibility score, 
          and actionable feedback to land your dream role faster.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link to="/upload">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-xl bg-primary text-background font-bold text-lg flex items-center gap-2 hover:bg-emerald-400 transition-colors shadow-[0_0_20px_rgba(16,185,129,0.4)]"
            >
              Start Free Analysis
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </Link>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl"
      >
        <FeatureCard 
          icon={<ShieldCheck className="w-8 h-8 text-primary" />}
          title="ATS Optimization"
          desc="Ensure your resume passes Applicant Tracking Systems with high compatibility."
        />
        <FeatureCard 
          icon={<Zap className="w-8 h-8 text-secondary" />}
          title="Instant Feedback"
          desc="Get detailed, section-by-section actionable advice on how to improve."
        />
        <FeatureCard 
          icon={<Sparkles className="w-8 h-8 text-accent" />}
          title="Skill Matching"
          desc="Compare your profile directly against target job descriptions."
        />
      </motion.div>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }) => (
  <div className="p-6 rounded-2xl bg-card border border-gray-800 hover:border-gray-700 transition-colors flex flex-col items-center text-center group">
    <div className="mb-4 p-3 rounded-xl bg-background border border-gray-800 group-hover:scale-110 transition-transform duration-300">
      {icon}
    </div>
    <h3 className="text-lg font-bold mb-2 text-white">{title}</h3>
    <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
  </div>
);

export default LandingPage;
