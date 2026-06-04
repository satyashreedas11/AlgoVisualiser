import { ControlPanel } from './ControlPanel';
import { AlgorithmHeader } from './AlgorithmHeader';
import { GlassCard } from '../common/GlassCard';

export function VisualizerLayout({ 
  algorithm,
  children, // The main visualization canvas
  explanationSection, // Text explanation for current step
  sidebarInputs, // Left panel inputs
  
  // Control Panel Props
  isPlaying, 
  onPlayPause, 
  onNextStep, 
  onPrevStep, 
  onReset,
  onGenerate,
  speed,
  onSpeedChange,
  isControlsDisabled
}) {
  return (
    <div className="flex flex-col h-full space-y-6 pb-32">
      <AlgorithmHeader algorithm={algorithm} />

      <div className="flex flex-col lg:flex-row gap-6 flex-grow">
        
        {/* Left Sidebar: Controls & Explanation */}
        <div className="w-full lg:w-80 flex flex-col gap-6 shrink-0">
          
          {/* Custom Algorithm Inputs */}
          {sidebarInputs && (
            <GlassCard className="p-5">
              <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-4 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
                Input Parameters
              </h3>
              {sidebarInputs}
            </GlassCard>
          )}

          {/* Explanation Panel */}
          <GlassCard className="flex-grow flex flex-col">
            <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-4 flex items-center gap-2 pb-4 border-b border-slate-800">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>
              Step Explanation
            </h3>
            <div className="flex-grow overflow-y-auto pr-2 custom-scrollbar">
              {explanationSection ? explanationSection : (
                <div className="flex h-full items-center justify-center text-slate-500 text-sm">
                  Waiting for visualization to start...
                </div>
              )}
            </div>
          </GlassCard>
        </div>

        {/* Center Canvas */}
        <div className="flex-grow flex flex-col min-h-[500px]">
          <GlassCard className="flex-grow relative overflow-hidden flex flex-col p-6">
            {children}
          </GlassCard>
        </div>
      </div>

      {/* Global Bottom Controls */}
      <div className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4 ptr-8 bg-gradient-to-t from-slate-950 via-slate-950/90 to-transparent pointer-events-none">
        <div className="max-w-7xl mx-auto pointer-events-auto">
          <ControlPanel 
            isPlaying={isPlaying}
            onPlayPause={onPlayPause}
            onNextStep={onNextStep}
            onPrevStep={onPrevStep}
            onReset={onReset}
            onGenerate={onGenerate}
            speed={speed}
            onSpeedChange={onSpeedChange}
            disabled={isControlsDisabled}
          />
        </div>
      </div>
    </div>
  );
}
