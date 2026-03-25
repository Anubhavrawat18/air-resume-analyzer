import { Link } from 'react-router-dom';
import { Briefcase } from 'lucide-react';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <header className="border-b border-card sticky top-0 z-50 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-primary/20 p-2 rounded-lg group-hover:bg-primary/30 transition-colors">
              <Briefcase className="w-6 h-6 text-primary" />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
              ResumeAI
            </span>
          </Link>
          <nav className="flex items-center gap-6 text-sm font-medium">
            <Link to="/upload" className="text-gray-300 hover:text-white transition-colors">Analyze</Link>
            <Link to="/history" className="text-gray-300 hover:text-white transition-colors">History</Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-6 py-8">
        {children}
      </main>

      <footer className="border-t border-card py-8 text-center text-gray-400 text-sm">
        <p>© 2024 ResumeAI Analyzer. Built for impact.</p>
      </footer>
    </div>
  );
};

export default Layout;
