import { motion } from 'framer-motion';
import { ArrowRight, Activity, GitCommit, Split } from 'lucide-react';

export function Hero({ onStart }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100 },
    },
  };

  return (
    <div className="relative min-h-[85vh] flex items-center justify-center pt-20 overflow-hidden">
      {/* Abstract Background Elements */}
      <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-prime-500/20 rounded-full blur-[100px] animate-pulse-slow" />
      <div className="absolute bottom-1/4 -right-1/4 w-[500px] h-[500px] bg-indigo-500/20 rounded-full blur-[120px]" style={{ animationDelay: '1s', animationDuration: '4s' }} />

      <motion.div 
        className="relative z-10 max-w-4xl mx-auto px-6 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 bg-slate-800/50 backdrop-blur-md px-4 py-2 rounded-full border border-slate-700 mb-8 shadow-lg">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-prime-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-prime-500"></span>
          </span>
          <span className="text-sm font-medium text-slate-300">Interactive Learning Platform</span>
        </motion.div>

        <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6">
          Master Algorithms <br className="hidden md:block" />
          with <span className="text-gradient">Visual Learning</span>.
        </motion.h1>

        <motion.p variants={itemVariants} className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          Demystify complex Divide & Conquer concepts through highly interactive, step-by-step visualizations and comprehensive complexity analysis.
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onStart}
            className="group relative px-8 py-4 bg-prime-600 hover:bg-prime-500 transition-all text-white font-semibold rounded-xl overflow-hidden shadow-[0_0_40px_-5px_rgba(14,165,233,0.4)] hover:shadow-[0_0_60px_-10px_rgba(14,165,233,0.6)]"
          >
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
            <span className="relative flex items-center justify-center space-x-2">
              <span>Start Visualizing</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
          <a
            href="#algorithms"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('algorithms')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-xl border border-slate-700 transition-all"
          >
            Explore Library
          </a>
        </motion.div>

        {/* Feature Highlights beneath buttons */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-20 text-left">
          {[
            { icon: Split, title: "Step-by-Step", desc: "Watch how problems are split and solved recursively." },
            { icon: Activity, title: "Complexity Analysis", desc: "Real-time master theorem and recurrence visualisations." },
            { icon: GitCommit, title: "Recursion Trees", desc: "Interactive tree diagrams for deep structural understanding." }
          ].map((feature, i) => (
            <div key={i} className="flex flex-col items-center sm:items-start space-y-3 p-4 rounded-xl hover:bg-slate-800/30 transition-colors border border-transparent hover:border-slate-800/50">
              <div className="p-3 bg-slate-800 rounded-lg text-prime-400">
                <feature.icon className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-slate-200">{feature.title}</h3>
              <p className="text-sm text-slate-400 text-center sm:text-left">{feature.desc}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
