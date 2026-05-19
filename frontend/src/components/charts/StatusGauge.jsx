import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

export function StatusGauge({ value, min = 0, max = 100, label, color }) {
  const percentage = Math.min(Math.max((value - min) / (max - min), 0), 1);
  const data = [
    { name: 'value', value: percentage * 100 },
    { name: 'remaining', value: 100 - (percentage * 100) }
  ];
  
  const COLORS = [color || 'var(--accent-primary)', 'var(--bg-card-hover)'];

  return (
    <div className="gauge-container" style={{ width: '100%', height: 120, position: 'relative' }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="100%"
            startAngle={180}
            endAngle={0}
            innerRadius={40}
            outerRadius={55}
            paddingAngle={0}
            dataKey="value"
            stroke="none"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div style={{ position: 'absolute', bottom: 0, width: '100%', textAlign: 'center' }}>
        <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>
          {value.toFixed(1)}
        </div>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
          {label}
        </div>
      </div>
    </div>
  );
}
