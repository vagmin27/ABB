import React from 'react';
import { GlassPanel } from '../ui/GlassPanel';
import { Brain, Settings2, Hand } from 'lucide-react';
import { cn } from '../../utils/cn';

export const HybridStatusWidget = ({ mode = 'AI' }) => { // 'AI', 'RULE', 'MANUAL'
  const modes = [
    { id: 'AI', label: 'AI Mode', icon: Brain, color: 'text-cyber-cyan', border: 'border-cyber-cyan', bg: 'bg-cyber-cyan/20', glow: 'shadow-neon-cyan' },
    { id: 'RULE', label: 'Rule Engine', icon: Settings2, color: 'text-cyber-green', border: 'border-cyber-green', bg: 'bg-cyber-green/20', glow: 'shadow-neon-green' },
    { id: 'MANUAL', label: 'Manual Override', icon: Hand, color: 'text-cyber-amber', border: 'border-cyber-amber', bg: 'bg-cyber-amber/20', glow: 'shadow-neon-amber' }
  ];

  return (
    <GlassPanel hoverGlow="cyan" className="flex flex-col h-full justify-between">
      <h3 className="text-gray-300 font-medium text-sm tracking-wider uppercase mb-2">Control Mode</h3>
      
      <div className="flex flex-col gap-2">
        {modes.map((m) => {
          const isActive = mode === m.id;
          const Icon = m.icon;
          
          return (
            <div 
              key={m.id}
              className={cn(
                "flex items-center gap-3 p-3 rounded-lg border transition-all duration-300",
                isActive ? cn(m.bg, m.border, m.glow) : "border-white/5 opacity-50 bg-cyber-panel/30"
              )}
            >
              <Icon className={cn("w-5 h-5", isActive ? m.color : "text-gray-500")} />
              <span className={cn(
                "text-sm font-bold tracking-widest uppercase",
                isActive ? m.color : "text-gray-500"
              )}>
                {m.label}
              </span>
              {isActive && (
                <div className="ml-auto w-2 h-2 rounded-full bg-white animate-ping" />
              )}
            </div>
          );
        })}
      </div>
    </GlassPanel>
  );
};
