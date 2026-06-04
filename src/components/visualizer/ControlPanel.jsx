import { Play, Pause, SkipBack, SkipForward, RefreshCw, Settings2 } from 'lucide-react';
import { GlassCard } from '../common/GlassCard';

export function ControlPanel({ 
  isPlaying, 
  onPlayPause, 
  onNextStep, 
  onPrevStep, 
  onReset,
  onGenerate,
  speed,
  onSpeedChange,
  disabled = false
}) {
  return (
    <GlassCard className="flex flex-col sm:flex-row items-center justify-between gap-6 py-4 px-6 md:px-8 bg-slate-900/80 border-t border-slate-700 w-full z-40 fixed bottom-0 left-0 right-0 shadow-[0_-10px_40px_-5px_rgba(0,0,0,0.5)]">
      
      {/* Playback Controls */}
      <div className="flex items-center space-x-4">
        <button 
          onClick={onPrevStep} 
          disabled={disabled}
          className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          title="Previous Step"
        >
          <SkipBack className="w-5 h-5" />
        </button>

        <button 
          onClick={onPlayPause}
          disabled={disabled}
          className="w-14 h-14 flex items-center justify-center bg-prime-600 hover:bg-prime-500 text-white rounded-full shadow-lg shadow-prime-500/20 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          title={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
        </button>

        <button 
          onClick={onNextStep} 
          disabled={disabled}
          className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          title="Next Step"
        >
          <SkipForward className="w-5 h-5" />
        </button>
      </div>

      {/* Speed & Actions */}
      <div className="flex items-center space-x-6 w-full sm:w-auto">
        
        {/* Speed Slider */}
        <div className="flex items-center space-x-3 w-32 sm:w-48">
          <Settings2 className="w-4 h-4 text-slate-500" />
          <input 
            type="range" 
            min="100" 
            max="2000" 
            step="100"
            value={bgSpeedToSlider(speed)} 
            onChange={(e) => onSpeedChange(sliderToSpeed(parseInt(e.target.value, 10)))}
            disabled={disabled}
            className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-prime-500"
            title="Animation Speed"
          />
        </div>

        <div className="w-px h-8 bg-slate-800 hidden sm:block"></div>

        {/* Generate & Reset */}
        <div className="flex items-center space-x-2">
          <button 
            onClick={onGenerate}
            disabled={isPlaying}
            className="flex items-center space-x-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-slate-600 rounded-lg text-sm font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <RefreshCw className="w-4 h-4" />
            <span className="hidden md:inline">Generate New</span>
          </button>
          
          <button 
            onClick={onReset}
            disabled={isPlaying}
            className="px-4 py-2 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg text-sm font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Reset
          </button>
        </div>
      </div>
    </GlassCard>
  );
}

// Helpers for reversing slider logically (right = fast = lower ms)
function sliderToSpeed(val) {
  return 2100 - val;
}
function bgSpeedToSlider(speed) {
  return 2100 - speed;
}
