import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchHistory } from '../hooks/useUpload';
import { FileText, Calendar, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const HistoryPage = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getHistory = async () => {
      try {
        const data = await fetchHistory();
        setHistory(data.data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    getHistory();
  }, []);

  if (loading) return <div className="text-center mt-20"><p className="text-gray-400">Loading history...</p></div>;
  if (error) return <div className="text-center mt-20 text-red-400"><p>{error}</p></div>;

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Analysis History</h1>
      {history.length === 0 ? (
        <div className="text-center py-20 bg-card rounded-2xl border border-gray-800">
          <FileText className="w-12 h-12 text-gray-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">No Past Analyses</h2>
          <p className="text-gray-400 mb-6">You haven't analyzed any resumes yet.</p>
          <Link to="/upload" className="px-6 py-3 bg-primary text-background rounded-xl font-bold hover:bg-emerald-400 transition-colors">
            Analyze Resume
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {history.map((item, i) => (
            <motion.div 
              key={item._id}
              initial={{opacity: 0, scale: 0.95}}
              animate={{opacity: 1, scale: 1}}
              transition={{delay: i * 0.1}}
              className="bg-card border border-gray-800 rounded-2xl p-6 hover:border-primary/50 transition-colors group relative"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-background rounded-xl">
                    <FileText className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{item.fileName}</h3>
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <Calendar className="w-3 h-3" />
                      {new Date(item.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-bold text-white">{item.analysisResult.resumeScore}</span>
                  <span className="text-sm text-gray-500 ml-1">Score</span>
                </div>
              </div>

              <div className="flex gap-2 flex-wrap mb-6">
                {item.analysisResult.skills?.slice(0, 4).map((s, idx) => (
                  <span key={idx} className="bg-gray-800/50 text-gray-300 text-xs px-2 py-1 rounded">
                    {s}
                  </span>
                ))}
                {item.analysisResult.skills?.length > 4 && (
                  <span className="text-xs text-gray-500 py-1">+{item.analysisResult.skills.length - 4} more</span>
                )}
              </div>

              <Link 
                to="/dashboard" 
                state={{ analysisData: item.analysisResult }}
                className="absolute inset-x-0 bottom-0 bg-primary/10 text-primary py-3 px-6 opacity-0 group-hover:opacity-100 transition-opacity font-semibold flex items-center justify-between rounded-b-2xl border-t border-primary/20"
              >
                View Full Analysis <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HistoryPage;
