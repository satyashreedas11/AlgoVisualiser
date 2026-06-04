import { Target, Github } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../../utils/helpers';

export function Navbar({ className }) {
  return (
    <nav className={cn("fixed top-0 left-0 right-0 z-50 glass-panel border-x-0 border-t-0 border-b-slate-800/60 px-6 py-4", className)}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-3 group outline-none">
          <div className="p-2 bg-prime-500/20 rounded-lg border border-prime-500/30 group-hover:bg-prime-500/30 transition-colors">
            <Target className="w-6 h-6 text-prime-400 group-hover:scale-110 transition-transform" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white group-hover:text-prime-100 transition-colors">
              Divide <span className="text-gradient">&</span> Conquer
            </h1>
            <p className="text-xs text-slate-400 font-medium group-hover:text-slate-300 transition-colors">Algorithm Visualizer</p>
          </div>
        </Link>

        <div className="flex items-center space-x-4">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-sm font-medium text-slate-300 hover:text-white transition-colors p-2 hover:bg-slate-800/50 rounded-lg"
          >
            <Github className="w-5 h-5" />
            <span className="hidden sm:inline">Star on GitHub</span>
          </a>
        </div>
      </div>
    </nav>
  );
}
