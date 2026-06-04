import { motion } from 'framer-motion';
import { GlassCard } from '../common/GlassCard';

export function AlgorithmHeader({ algorithm }) {
  if (!algorithm) return null;
  
  const Icon = algorithm.icon;

  return (
    <GlassCard className="mb-6 border-l-4 border-l-prime-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div className={`p-3 rounded-xl bg-gradient-to-br ${algorithm.color} bg-opacity-20 shadow-lg`}>
            <Icon className="w-8 h-8 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight">{algorithm.title}</h2>
            <div className="flex flex-wrap gap-2 mt-2">
              {algorithm.tags.map(tag => (
                <span key={tag} className="text-xs font-semibold tracking-wider uppercase px-2 py-1 rounded bg-slate-800 text-slate-300">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex space-x-6 bg-slate-950/50 p-4 rounded-xl border border-slate-800">
          <div>
            <p className="text-xs text-slate-500 uppercase font-semibold mb-1">Time Complexity</p>
            <p className="text-lg font-mono text-prime-400 font-bold">{algorithm.complexity.time}</p>
          </div>
          <div className="w-px bg-slate-800"></div>
          <div>
            <p className="text-xs text-slate-500 uppercase font-semibold mb-1">Space</p>
            <p className="text-lg font-mono text-indigo-400 font-bold">{algorithm.complexity.space}</p>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
