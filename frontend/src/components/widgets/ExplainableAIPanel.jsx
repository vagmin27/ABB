import React from 'react';
import { GlassPanel } from '../ui/GlassPanel';
import { BrainCircuit, Search, Zap } from 'lucide-react';
import { cn } from '../../utils/cn';
import { motion } from 'framer-motion';

export const ExplainableAIPanel = ({ 
  confidence = 94.2, 
  failureProb = 1.4, 
  rootCause = 'None',
  anomalies = []
}) => {
  return (
    <GlassPanel hoverGlow="magenta" className="flex flex-col h-full">
      <div className="flex items-center gap-2 mb-4">
        <BrainCircuit className="w-5 h-5 text-cyber-magenta" />
        <h3 className="text-gray-300 font-medium text-sm tracking-wider uppercase">AI Copilot Analysis</h3>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-cyber-panel/40 p-3 rounded-lg border border-white/5">
          <div className="text-xs text-gray-400 uppercase tracking-wide mb-1">Confidence Score</div>
          <div className="text-2xl font-bold font-mono text-cyber-magenta">{confidence}%</div>
        </div>
        <div className="bg-cyber-panel/40 p-3 rounded-lg border border-white/5">
          <div className="text-xs text-gray-400 uppercase tracking-wide mb-1">Failure Probability</div>
          <div className={cn(
            "text-2xl font-bold font-mono",
            failureProb > 50 ? "text-cyber-red" : failureProb > 20 ? "text-cyber-amber" : "text-cyber-green"
          )}>
            {failureProb}%
          </div>
        </div>
      </div>

      <div className="flex-1">
        <h4 className="text-xs text-gray-400 uppercase tracking-wide flex items-center gap-1 mb-2">
          <Search className="w-3 h-3" /> Root Cause / Anomalies
        </h4>
        <div className="space-y-2">
          {rootCause !== 'None' && (
            <div className="text-sm bg-cyber-red/10 border border-cyber-red/30 text-cyber-red p-2 rounded">
              <span className="font-bold">Suspected Root Cause:</span> {rootCause}
            </div>
          )}
          
          {anomalies.length > 0 ? (
            anomalies.map((anom, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-xs flex items-start gap-2 text-gray-300 bg-white/5 p-2 rounded"
              >
                <Zap className="w-3 h-3 text-cyber-amber shrink-0 mt-0.5" />
                <span>{anom.reason}</span>
              </motion.div>
            ))
          ) : (
            <div className="text-sm text-gray-500 italic p-2">
              Behavior is normal. No anomalies detected in current window.
            </div>
          )}
        </div>
      </div>
    </GlassPanel>
  );
};
