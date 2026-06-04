import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { GlassCard } from '../common/GlassCard';

export function AlgorithmCard({ algorithm }) {
  const Icon = algorithm.icon;
  
  return (
    <motion.div
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.98 }}
      className="h-full"
    >
      <Link to={`/visualizer/${algorithm.id}`} className="block h-full">
        <GlassCard 
          interactive 
          className="h-full flex flex-col group"
        >
        <div className="flex items-start justify-between mb-4">
          <div className={`p-3 rounded-lg bg-gradient-to-br ${algorithm.color} bg-opacity-10 shadow-lg`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
          <motion.div 
            initial={{ opacity: 0, rotate: -45 }}
            whileHover={{ opacity: 1, rotate: 0 }}
            className="p-2 rounded-full bg-slate-800 text-slate-400 group-hover:text-prime-400 transition-colors"
          >
            <ArrowUpRight className="w-4 h-4" />
          </motion.div>
        </div>
        
        <h3 className="text-xl font-bold text-slate-100 mb-2">{algorithm.title}</h3>
        
        <p className="text-sm text-slate-400 mb-6 flex-grow line-clamp-3">
          {algorithm.description}
        </p>
        
        <div className="mt-auto space-y-3">
          <div className="flex flex-wrap gap-2">
            {algorithm.tags.map(tag => (
              <span key={tag} className="text-[10px] font-semibold tracking-wider uppercase px-2 py-1 rounded bg-slate-800/50 text-slate-300 border border-slate-700/50">
                {tag}
              </span>
            ))}
          </div>
          
          <div className="grid grid-cols-2 gap-2 pt-4 border-t border-slate-800/60">
            <div>
              <p className="text-[10px] text-slate-500 uppercase font-semibold">Time</p>
              <p className="text-sm font-mono text-slate-300">{algorithm.complexity.time}</p>
            </div>
            <div>
              <p className="text-[10px] text-slate-500 uppercase font-semibold">Space</p>
              <p className="text-sm font-mono text-slate-300">{algorithm.complexity.space}</p>
            </div>
          </div>
        </div>
      </GlassCard>
      </Link>
    </motion.div>
  );
}
