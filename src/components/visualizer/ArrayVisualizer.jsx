import { motion } from 'framer-motion';

export function ArrayVisualizer({ 
  array, 
  highlightIndices = [], 
  swapIndices = [],
  pivotIndex = -1,
  sortedIndices = []
}) {
  const maxValue = Math.max(...array, 1);

  return (
    <div className="w-full h-full flex items-end justify-center gap-1 md:gap-2 p-4">
      {array.map((value, idx) => {
        const heightPercent = `${(value / maxValue) * 100}%`;
        
        let bgColor = 'bg-prime-500'; // Default
        
        if (sortedIndices.includes(idx)) {
          bgColor = 'bg-emerald-500'; // Sorted
        } else if (pivotIndex === idx) {
          bgColor = 'bg-purple-500'; // Pivot
        } else if (swapIndices.includes(idx)) {
          bgColor = 'bg-red-500'; // Swapping
        } else if (highlightIndices.includes(idx)) {
          bgColor = 'bg-amber-400'; // Comparing
        }

        return (
          <motion.div
            key={idx} // Note: in a real app, using index as key during arbitrary reordering can mess up animate presence, but for simple height animations it's okay. If actually swapping dom elements use stable IDs.
            layout
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: 'spring',
              stiffness: 300,
              damping: 20
            }}
            className={`w-full max-w-[40px] rounded-t-lg relative group flex flex-col justify-end items-center shadow-lg ${bgColor}`}
            style={{ height: heightPercent, minHeight: '20px' }}
          >
            {/* Tooltip on hover */}
            <div className="opacity-0 group-hover:opacity-100 absolute -top-8 bg-slate-800 text-white text-xs font-bold px-2 py-1 rounded shadow-xl pointer-events-none transition-opacity z-10">
              {value}
            </div>
            {/* Show value inside bar if space permits */}
            <span className="text-[10px] sm:text-xs font-bold text-slate-950 mb-1 opacity-60">
              {value}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}
