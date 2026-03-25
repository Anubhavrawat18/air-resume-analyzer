import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadCloud, FileText, CheckCircle, Loader2 } from 'lucide-react';
import { analyzeResume } from '../hooks/useUpload';

const UploadPage = () => {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState(null);

  const onDrop = useCallback(acceptedFiles => {
    if (acceptedFiles?.length > 0) {
      setFile(acceptedFiles[0]);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
    onDrop,
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1
  });

  const handleAnalyze = async () => {
    if (!file) return;
    setIsAnalyzing(true);
    setError(null);
    try {
      const data = await analyzeResume(file, jobDescription);
      navigate('/dashboard', { state: { analysisData: data.data, historyId: data.historyId } });
    } catch (err) {
      setError(err.message || "An unexpected error occurred.");
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col items-center">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold mb-4">Analyze Your Resume</h1>
        <p className="text-gray-400">Upload your PDF resume and optionally provide a target job description.</p>
      </div>

      <div className="w-full bg-card rounded-2xl border border-gray-800 p-8 shadow-2xl">
        <div 
          {...getRootProps()} 
          className={`border-2 border-dashed rounded-xl p-12 text-center transition-all cursor-pointer flex flex-col items-center justify-center
            ${isDragActive ? 'border-primary bg-primary/5' : 'border-gray-700 hover:border-gray-500 bg-background/50'}`}
        >
          <input {...getInputProps()} />
          <AnimatePresence mode="wait">
            {file ? (
              <motion.div
                key="file"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex items-center gap-4 text-primary"
              >
                <FileText className="w-12 h-12" />
                <div className="text-left">
                  <p className="font-semibold text-lg">{file.name}</p>
                  <p className="text-sm text-gray-400">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                </div>
                <CheckCircle className="w-6 h-6 ml-4 hidden sm:block" />
              </motion.div>
            ) : (
              <motion.div
                key="upload"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center"
              >
                <div className="p-4 rounded-full bg-gray-800/50 mb-4">
                  <UploadCloud className="w-8 h-8 text-gray-400" />
                </div>
                <p className="text-lg font-medium">Drag & drop your resume here</p>
                <p className="text-sm text-gray-500 mt-2">or click to browse from your computer</p>
                <p className="text-xs text-gray-600 mt-4">Supported format: PDF only. Max size: 5MB</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-8">
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Target Job Description (Optional)
          </label>
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the job description here for better matching scores..."
            className="w-full bg-background border border-gray-700 rounded-xl p-4 min-h-[120px] text-white focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none resize-y"
          />
        </div>

        {error && (
          <div className="text-red-400 mt-4 text-center text-sm p-3 bg-red-400/10 rounded-lg">
            {error}
          </div>
        )}

        <div className="mt-8 flex justify-center">
          <button
            onClick={handleAnalyze}
            disabled={!file || isAnalyzing}
            className={`px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 min-w-[200px] transition-all
              ${!file ? 'bg-gray-800 text-gray-500 cursor-not-allowed' 
              : 'bg-primary text-background hover:bg-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:scale-105'}`}
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Analyzing AI...
              </>
            ) : (
              'Start Analysis'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default UploadPage;
