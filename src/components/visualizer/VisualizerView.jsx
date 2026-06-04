import { useState, useEffect, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import { VisualizerLayout } from './VisualizerLayout';
import { ArrayVisualizer } from './ArrayVisualizer';
import { RecursionTree } from './RecursionTree';
import { generateMergeSortSteps } from '../../algorithms/mergeSort';
import { generateQuickSortSteps } from '../../algorithms/quickSort';
import { generateMaxSubarraySteps } from '../../algorithms/maxSubarray';
import { generateMinMaxSteps } from '../../algorithms/minMax';
import { generateMatrixMulSteps } from '../../algorithms/matrixMul';
import { generateStrassenSteps } from '../../algorithms/strassen';
import { generateClosestPairSteps } from '../../algorithms/closestPair';
import { generateConvexHullSteps } from '../../algorithms/convexHull';
import { algorithms } from '../../data/algorithms';

function getMasterTheoremExplanation(algoId) {
  const explanations = {
    'merge-sort': 'T(n) = 2T(n/2) + O(n). Here a=2, b=2, f(n)=n. Since log₂(2)=1 and f(n)=Θ(n¹), Case 2 of Master Theorem applies: T(n) = Θ(n log n).',
    'quick-sort': 'Average case: T(n) = 2T(n/2) + O(n). By Case 2: Θ(n log n). Worst case (unbalanced partitions): T(n) = T(n-1) + O(n) → O(n²).',
    'matrix-multiplication': 'T(n) = 8T(n/2) + O(n²). Here a=8, b=2, f(n)=n². Since log₂(8)=3 > 2, Case 1 applies: T(n) = Θ(n³).',
    'strassen': 'T(n) = 7T(n/2) + O(n²). Here a=7, b=2, f(n)=n². Since log₂(7)≈2.807 > 2, Case 1 applies: T(n) = Θ(n^log₂7) ≈ Θ(n^2.807).',
    'min-max': 'T(n) = 2T(n/2) + O(1). Here a=2, b=2, f(n)=1. Since log₂(2)=1 > 0, Case 1 applies: T(n) = Θ(n).',
    'max-subarray': 'T(n) = 2T(n/2) + O(n). Here a=2, b=2, f(n)=n. Case 2 applies since f(n)=Θ(n^log₂2) = Θ(n): T(n) = Θ(n log n).',
    'closest-pair': 'T(n) = 2T(n/2) + O(n). Same as merge sort pattern. Case 2: T(n) = Θ(n log n). The O(n) term comes from the strip processing.',
    'convex-hull': 'T(n) = 2T(n/2) + O(n). Divide into two halves, merge hulls in O(n). Case 2 of Master Theorem: T(n) = Θ(n log n).',
  };
  return explanations[algoId] || 'Use the Master Theorem to solve the recurrence relation above.';
}

export function VisualizerView({ algorithmId, onBack }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1000); // 1000ms delay by default
  const [stepIndex, setStepIndex] = useState(0);
  
  const [inputSize, setInputSize] = useState(15);
  const [stepsData, setStepsData] = useState([]);
  const [treeData, setTreeData] = useState(null);
  
  const timerRef = useRef(null);

  const algorithm = algorithms.find(a => a.id === algorithmId);
  
  // Initialization & Generation
  const generateData = useCallback(() => {
    let result = null;
    const isMatrixAlgo = algorithmId === 'matrix-multiplication' || algorithmId === 'strassen';
    const isGeomAlgo = algorithmId === 'closest-pair' || algorithmId === 'convex-hull';

    if (algorithmId === 'merge-sort') {
      const arr = Array.from({ length: inputSize }, () => Math.floor(Math.random() * 90) + 10);
      result = generateMergeSortSteps(arr);
    } else if (algorithmId === 'quick-sort') {
      const arr = Array.from({ length: inputSize }, () => Math.floor(Math.random() * 90) + 10);
      result = generateQuickSortSteps(arr);
    } else if (algorithmId === 'max-subarray') {
      // Use values from -50 to 50 for subarray sum
      const arr = Array.from({ length: inputSize }, () => Math.floor(Math.random() * 101) - 50);
      result = generateMaxSubarraySteps(arr);
    } else if (algorithmId === 'min-max') {
      const arr = Array.from({ length: inputSize }, () => Math.floor(Math.random() * 90) + 10);
      result = generateMinMaxSteps(arr);
    } else if (algorithmId === 'matrix-multiplication') {
      result = generateMatrixMulSteps(4); // fixed 4x4
    } else if (algorithmId === 'strassen') {
      result = generateStrassenSteps(4); // fixed 4x4
    } else if (algorithmId === 'closest-pair') {
      result = generateClosestPairSteps(inputSize);
    } else if (algorithmId === 'convex-hull') {
      result = generateConvexHullSteps(inputSize);
    } else {
      const arr = Array.from({ length: inputSize }, () => Math.floor(Math.random() * 90) + 10);
      result = { steps: [{ array: arr, phase: 'Not Implemented', description: 'Visualization coming soon.', highlightIndices: [], swapIndices: [], sortedIndices: [], activeNodeId: null }], treeData: { id: 'root', label: 'Root' } };
    }

    setStepsData(result.steps);
    setTreeData(result.treeData);
    setStepIndex(0);
    setIsPlaying(false);
  }, [algorithmId, inputSize]);

  useEffect(() => {
    generateData();
  }, [generateData]);

  // Playback Engine
  useEffect(() => {
    if (isPlaying && stepIndex < stepsData.length - 1) {
      timerRef.current = setTimeout(() => {
        setStepIndex(prev => prev + 1);
      }, speed);
    } else if (isPlaying && stepIndex >= stepsData.length - 1) {
      setIsPlaying(false); // Stop playing when done
    }

    return () => clearTimeout(timerRef.current);
  }, [isPlaying, stepIndex, stepsData.length, speed]);
  
  const handlePlayPause = () => setIsPlaying(!isPlaying);
  const handleNextStep = () => setStepIndex(prev => Math.min(stepsData.length - 1, prev + 1));
  const handlePrevStep = () => { setIsPlaying(false); setStepIndex(prev => Math.max(0, prev - 1)); };
  const handleReset = () => { setIsPlaying(false); setStepIndex(0); };
  const handleGenerate = () => { generateData(); };
  
  const currentStep = stepsData[stepIndex] || null;

  const isMatrixAlgo = algorithmId === 'matrix-multiplication' || algorithmId === 'strassen';

  const sidebarInputs = (
    <div className="space-y-4">
      {!isMatrixAlgo && (
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase">Input Size (N)</label>
          <div className="flex items-center gap-3 text-sm">
            <input 
              type="range" 
              min="5" 
              max="40" 
              value={inputSize}
              onChange={(e) => setInputSize(parseInt(e.target.value, 10))}
              disabled={isPlaying}
              className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none accent-prime-500 disabled:opacity-50" 
            />
            <span className="text-slate-300 font-mono w-6 text-right">{inputSize}</span>
          </div>
        </div>
      )}
      {isMatrixAlgo && (
        <p className="text-xs text-slate-400">Matrix size is fixed at 4×4 for this visualization.</p>
      )}
      <button 
        onClick={handleGenerate}
        disabled={isPlaying}
        className="w-full mt-2 px-4 py-2 bg-prime-600 hover:bg-prime-500 text-white rounded-lg transition-colors text-sm font-semibold disabled:opacity-50"
      >
        Generate New Input
      </button>

      {/* Complexity Info */}
      {algorithm?.complexity && (
        <div className="mt-4 pt-4 border-t border-slate-800 space-y-3">
          <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Time Complexity Analysis</h4>
          
          {/* Recurrence Relation - Prominent */}
          <div className="bg-slate-950/50 p-4 rounded-lg border border-prime-500/30 space-y-2">
            <p className="text-[10px] text-slate-500 uppercase font-semibold tracking-wider">Recurrence Relation</p>
            <p className="text-prime-400 font-mono text-sm font-bold">{algorithm.complexity.recurrence}</p>
          </div>

          {/* Master Theorem Explanation */}
          <div className="bg-slate-950/50 p-3 rounded-lg border border-slate-800 space-y-2">
            <p className="text-[10px] text-slate-500 uppercase font-semibold tracking-wider">Master Theorem</p>
            <p className="text-xs text-slate-400 leading-relaxed">
              {getMasterTheoremExplanation(algorithmId)}
            </p>
            <div className="flex items-center gap-2 pt-1">
              <span className="text-[10px] text-slate-500">Result:</span>
              <span className="text-sm font-mono font-bold text-emerald-400">{algorithm.complexity.time}</span>
            </div>
          </div>

          {/* Best / Avg / Worst */}
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="bg-emerald-500/10 p-2 rounded text-center border border-emerald-500/20">
              <p className="text-emerald-500/70 mb-0.5">Best</p>
              <p className="text-emerald-400 font-mono font-bold">{algorithm.complexity.best}</p>
            </div>
            <div className="bg-amber-500/10 p-2 rounded text-center border border-amber-500/20">
              <p className="text-amber-500/70 mb-0.5">Avg</p>
              <p className="text-amber-400 font-mono font-bold">{algorithm.complexity.average}</p>
            </div>
            <div className="bg-red-500/10 p-2 rounded text-center border border-red-500/20">
              <p className="text-red-500/70 mb-0.5">Worst</p>
              <p className="text-red-400 font-mono font-bold">{algorithm.complexity.worst}</p>
            </div>
          </div>

          {/* Space Complexity */}
          <div className="flex items-center justify-between text-xs bg-slate-950/30 px-3 py-2 rounded border border-slate-800">
            <span className="text-slate-500">Space Complexity</span>
            <span className="text-indigo-400 font-mono font-bold">{algorithm.complexity.space}</span>
          </div>
        </div>
      )}
    </div>
  );

  const explanationSection = currentStep ? (
    <div className="space-y-4 text-sm text-slate-300">
      {/* Step progress */}
      <div className="flex items-center justify-between text-xs text-slate-500">
        <span>Step {stepIndex + 1} / {stepsData.length}</span>
        <div className="w-24 h-1 bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full bg-prime-500 rounded-full transition-all" style={{ width: `${((stepIndex + 1) / stepsData.length) * 100}%` }} />
        </div>
      </div>
      <div className={`p-3 rounded-lg border ${
        currentStep.phase === 'Divide' ? 'bg-amber-500/10 border-amber-500/30' :
        currentStep.phase === 'Conquer' ? 'bg-emerald-500/10 border-emerald-500/30' :
        currentStep.phase === 'Combine' ? 'bg-blue-500/10 border-blue-500/30' :
        currentStep.phase === 'Complete' ? 'bg-emerald-500/10 border-emerald-500/30' :
        'bg-prime-500/10 border-prime-500/30'
      }`}>
        <h4 className={`font-semibold mb-1 ${
          currentStep.phase === 'Divide' ? 'text-amber-400' :
          currentStep.phase === 'Conquer' ? 'text-emerald-400' :
          currentStep.phase === 'Combine' ? 'text-blue-400' :
          currentStep.phase === 'Complete' ? 'text-emerald-400' :
          'text-prime-400'
        }`}>
          {currentStep.phase} Phase
        </h4>
        <p>{currentStep.description}</p>
      </div>
    </div>
  ) : null;

  return (
    <div className="relative">
      <Link 
        to="/"
        className="absolute -top-12 left-0 z-10 px-4 py-2 bg-slate-800/80 hover:bg-slate-700 backdrop-blur-sm text-white rounded-lg transition-all flex items-center space-x-2 text-sm font-medium border border-slate-700/50"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        <span>Back to Library</span>
      </Link>

      <VisualizerLayout
        algorithm={algorithm}
        isPlaying={isPlaying}
        onPlayPause={handlePlayPause}
        onNextStep={handleNextStep}
        onPrevStep={handlePrevStep}
        onReset={handleReset}
        onGenerate={handleGenerate}
        speed={speed}
        onSpeedChange={setSpeed}
        isControlsDisabled={false}
        sidebarInputs={sidebarInputs}
        explanationSection={explanationSection}
      >
        <div className="flex flex-col w-full h-full gap-4">
          {/* Main Array Visualization Canvas */}
          <div className="flex-grow min-h-[50%] bg-slate-950/40 rounded-xl p-4 border border-slate-800/80">
            {currentStep?.array && (
              <ArrayVisualizer 
                array={currentStep.array}
                highlightIndices={currentStep.highlightIndices}
                swapIndices={currentStep.swapIndices}
                sortedIndices={currentStep.sortedIndices}
                pivotIndex={currentStep.pivotIndex}
              />
            )}
          </div>
          
          {/* Recursion Tree Dashboard */}
          <div className="h-64 sm:h-80 bg-slate-950/40 rounded-xl border border-slate-800/80 shrink-0">
            {treeData && (
              <RecursionTree 
                data={treeData} 
                activeNodeId={currentStep?.activeNodeId} 
              />
            )}
          </div>
        </div>
      </VisualizerLayout>
    </div>
  );
}
