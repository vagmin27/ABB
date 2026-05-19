import React from 'react';
import { GlassPanel } from '../ui/GlassPanel';
import { PulseIndicator } from '../ui/PulseIndicator';
import { motion } from 'framer-motion';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { cn } from '../../utils/cn';
import { Activity } from 'lucide-react';

export const TelemetryCard = ({ 
  title, 
  value, 
  unit, 
  status = 'online', 
  trend = 0, 
  data = [], 
  icon: Icon = Activity 
}) => {
  const getStatusColor = () => {
    switch(status) {
      case 'critical': return 'text-cyber-red shadow-neon-red';
      case 'warning': return 'text-cyber-amber shadow-neon-amber';
      case 'online': return 'text-cyber-cyan shadow-neon-cyan';
      default: return 'text-gray-400';
    }
  };

  const getLineColor = () => {
    switch(status) {
      case 'critical': return '#FF1744';
      case 'warning': return '#FFC107';
      default: return '#00E5FF';
    }
  };

  return (
    <GlassPanel hoverGlow={status === 'critical' ? 'red' : status === 'warning' ? 'amber' : 'cyan'}>
      <div className="flex justify-between items-start mb-2">
        <div className="flex items-center gap-2">
          <Icon className={cn("w-5 h-5", getStatusColor())} />
          <h3 className="text-gray-300 font-medium text-sm tracking-wider uppercase">{title}</h3>
        </div>
        <PulseIndicator status={status} size="sm" />
      </div>

      <div className="mt-4 flex items-end justify-between">
        <div>
          <motion.div 
            key={value}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn("text-3xl font-bold font-mono", getStatusColor())}
          >
            {value !== undefined ? Number(value).toFixed(2) : '--'}
            <span className="text-sm text-gray-500 ml-1">{unit}</span>
          </motion.div>
          {trend !== 0 && (
            <div className={cn("text-xs mt-1", trend > 0 ? "text-cyber-green" : "text-cyber-red")}>
              {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}% from last hour
            </div>
          )}
        </div>

        <div className="w-24 h-12">
          {data.length > 0 && (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke={getLineColor()} 
                  strokeWidth={2} 
                  dot={false}
                  isAnimationActive={false} // Disable to prevent jitter on high freq updates
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </GlassPanel>
  );
};
