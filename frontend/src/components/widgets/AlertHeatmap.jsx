import React from 'react';
import { GlassPanel } from '../ui/GlassPanel';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../utils/cn';
import { AlertTriangle, Info, XCircle } from 'lucide-react';

export const AlertHeatmap = ({ alerts = [], maxDisplay = 5 }) => {
  const displayAlerts = alerts.slice(0, maxDisplay);

  const getSeverityStyles = (severity) => {
    switch(severity) {
      case 'critical':
        return { icon: XCircle, color: 'text-cyber-red', bg: 'bg-cyber-red/10 border-cyber-red/30' };
      case 'warning':
        return { icon: AlertTriangle, color: 'text-cyber-amber', bg: 'bg-cyber-amber/10 border-cyber-amber/30' };
      default:
        return { icon: Info, color: 'text-cyber-cyan', bg: 'bg-cyber-cyan/10 border-cyber-cyan/30' };
    }
  };

  return (
    <GlassPanel hoverGlow="red" className="flex flex-col h-full">
      <h3 className="text-gray-300 font-medium text-sm tracking-wider uppercase mb-4">Live Alert Feed</h3>
      
      <div className="flex-1 overflow-y-auto scada-scrollbar pr-2 space-y-2">
        <AnimatePresence initial={false}>
          {displayAlerts.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-gray-500 text-sm italic text-center mt-4"
            >
              No active alerts. Systems nominal.
            </motion.div>
          ) : (
            displayAlerts.map((alert, index) => {
              const { icon: Icon, color, bg } = getSeverityStyles(alert.severity);
              return (
                <motion.div
                  key={alert.id || index}
                  initial={{ opacity: 0, x: -20, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                  layout
                  className={cn(
                    "p-3 rounded-lg border flex gap-3 items-start backdrop-blur-sm",
                    bg
                  )}
                >
                  <Icon className={cn("w-5 h-5 shrink-0 mt-0.5", color)} />
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center mb-1">
                      <span className={cn("text-xs font-bold uppercase tracking-wider", color)}>
                        {alert.type || 'SYSTEM ALARM'}
                      </span>
                      <span className="text-[10px] text-gray-400">
                        {new Date(alert.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                    <p className="text-sm text-gray-200 truncate">{alert.message}</p>
                  </div>
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>
    </GlassPanel>
  );
};
