import React from 'react';
import { GlassPanel } from '../ui/GlassPanel';
import { Power, RotateCcw, AlertOctagon } from 'lucide-react';
import { cn } from '../../utils/cn';

export const OverrideControls = ({ onShutdown, onRestart, onEmergencyStop, isProcessing = false }) => {
  return (
    <GlassPanel hoverGlow="amber">
      <h3 className="text-gray-300 font-medium text-sm tracking-wider uppercase mb-4 flex items-center gap-2">
        <AlertOctagon className="w-4 h-4 text-cyber-amber" />
        Manual Override
      </h3>
      
      <div className="flex gap-3 mt-4">
        <button
          onClick={onRestart}
          disabled={isProcessing}
          className={cn(
            "flex-1 py-3 px-2 rounded-lg flex flex-col items-center justify-center gap-2 transition-all duration-300",
            "bg-cyber-panel/50 border border-cyber-cyan/30 text-cyber-cyan",
            "hover:bg-cyber-cyan/10 hover:shadow-neon-cyan hover:border-cyber-cyan",
            "disabled:opacity-50 disabled:cursor-not-allowed"
          )}
        >
          <RotateCcw className="w-6 h-6" />
          <span className="text-xs font-bold uppercase tracking-widest">Restart</span>
        </button>

        <button
          onClick={onShutdown}
          disabled={isProcessing}
          className={cn(
            "flex-1 py-3 px-2 rounded-lg flex flex-col items-center justify-center gap-2 transition-all duration-300",
            "bg-cyber-panel/50 border border-cyber-red/30 text-cyber-red",
            "hover:bg-cyber-red/10 hover:shadow-neon-red hover:border-cyber-red",
            "disabled:opacity-50 disabled:cursor-not-allowed"
          )}
        >
          <Power className="w-6 h-6" />
          <span className="text-xs font-bold uppercase tracking-widest">Shutdown</span>
        </button>
      </div>

      <button
          onClick={onEmergencyStop}
          disabled={isProcessing}
          className={cn(
            "w-full mt-3 py-3 px-2 rounded-lg flex items-center justify-center gap-2 transition-all duration-300",
            "bg-cyber-red/20 border-2 border-cyber-red text-white",
            "hover:bg-cyber-red hover:shadow-neon-red",
            "disabled:opacity-50 disabled:cursor-not-allowed"
          )}
        >
          <span className="text-sm font-black uppercase tracking-[0.2em]">Emergency Stop</span>
        </button>
    </GlassPanel>
  );
};
