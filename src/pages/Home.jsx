import { motion } from 'framer-motion';
import { Hero } from '../components/home/Hero';
import { AlgorithmCard } from '../components/home/AlgorithmCard';
import { algorithms } from '../data/algorithms';

export function Home() {
  const handleStart = () => {
    document.getElementById('algorithms')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.div
      key="home"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
    >
      <Hero onStart={handleStart} />
      
      <section id="algorithms" className="py-20 px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12 text-center">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
              Select an <span className="text-gradient">Algorithm</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto mb-4">
              Choose a divide and conquer algorithm below to dive into its interactive visualization, complexity analysis, and step-by-step breakdown.
            </p>
            <span className="inline-block bg-prime-500/10 text-prime-400 text-xs font-bold px-3 py-1 rounded-full border border-prime-500/30">
              {algorithms.length} Algorithms Available
            </span>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {algorithms.map((algo) => (
              <AlgorithmCard 
                key={algo.id} 
                algorithm={algo} 
              />
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}
