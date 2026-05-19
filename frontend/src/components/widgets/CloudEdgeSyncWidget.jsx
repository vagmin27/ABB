import React from 'react';
import { GlassPanel } from '../ui/GlassPanel';
import { Cloud, Server, ArrowRightLeft } from 'lucide-react';
import { PulseIndicator } from '../ui/PulseIndicator';
import { cn } from '../../utils/cn';

export const CloudEdgeSyncWidget = ({ 
  isSyncing = true, 
  latency = 45, 
  queueSize = 12, 
  status = 'online' 
}) => {
  return (
    <GlassPanel hoverGlow="blue" className="flex flex-col h-full">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-gray-300 font-medium text-sm tracking-wider uppercase">Edge/Cloud Sync</h3>
        <PulseIndicator status={status} size="sm" />
      </div>

      <div className="flex items-center justify-between flex-1 px-4">
        {/* Edge Node */}
        <div className="flex flex-col items-center gap-2">
          <div className="w-12 h-12 rounded-full bg-cyber-panel border-2 border-cyber-cyan flex items-center justify-center shadow-neon-cyan">
            <Server className="w-6 h-6 text-cyber-cyan" />
          </div>
          <span className="text-xs font-bold text-cyber-cyan uppercase">Edge</span>
        </div>

        {/* Sync Link */}
        <div className="flex flex-col items-center flex-1 px-4">
          <div className="w-full relative flex items-center justify-center">
            <div className="absolute w-full h-[2px] bg-cyber-blue/30" />
            <ArrowRightLeft className={cn(
              "w-5 h-5 text-cyber-blue relative z-10 bg-cyber-bg px-1",
              isSyncing && "animate-pulse"
            )} />
          </div>
          <div className="mt-2 text-[10px] text-gray-400 font-mono text-center">
            <div>{latency}ms Ping</div>
            <div className={cn(queueSize > 100 ? "text-cyber-amber" : "")}>Q: {queueSize} msgs</div>
          </div>
        </div>

        {/* Cloud Node */}
        <div className="flex flex-col items-center gap-2">
          <div className="w-12 h-12 rounded-full bg-cyber-panel border-2 border-cyber-blue flex items-center justify-center shadow-[0_0_15px_rgba(41,121,255,0.5)]">
            <Cloud className="w-6 h-6 text-cyber-blue" />
          </div>
          <span className="text-xs font-bold text-cyber-blue uppercase">Cloud</span>
        </div>
      </div>
    </GlassPanel>
  );
};
