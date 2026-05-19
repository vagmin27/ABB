import React from 'react';
import { GlassPanel } from '../ui/GlassPanel';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

export const LiveGraph = ({ 
  data, 
  title, 
  dataKey = "value", 
  timeKey = "timestamp",
  color = "#00E5FF",
  height = 300 
}) => {
  return (
    <GlassPanel hoverGlow="cyan" className="h-full flex flex-col flex-1 w-full min-h-0">
      <h3 className="text-gray-300 font-medium text-sm tracking-wider uppercase mb-4">{title}</h3>
      <div className="flex-1 w-full min-h-0 relative">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id={`colorGradient-${dataKey}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={color} stopOpacity={0.8}/>
                <stop offset="95%" stopColor={color} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis 
              dataKey={timeKey} 
              stroke="rgba(255,255,255,0.2)" 
              tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }} 
              tickFormatter={(val) => {
                const date = new Date(val);
                return `${date.getHours()}:${date.getMinutes().toString().padStart(2, '0')}`;
              }}
            />
            <YAxis 
              stroke="rgba(255,255,255,0.2)" 
              tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }} 
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'rgba(15, 23, 42, 0.9)', 
                border: '1px solid rgba(0, 229, 255, 0.2)',
                backdropFilter: 'blur(8px)',
                borderRadius: '8px',
                color: '#fff'
              }}
              labelFormatter={(label) => new Date(label).toLocaleTimeString()}
            />
            <Area 
              type="monotone" 
              dataKey={dataKey} 
              stroke={color} 
              strokeWidth={2}
              fillOpacity={1} 
              fill={`url(#colorGradient-${dataKey})`} 
              isAnimationActive={false} // Disable to maintain performance on streaming
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </GlassPanel>
  );
};
