import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function LiveTelemetryChart({ data, dataKey, color, label }) {
  return (
    <div className="chart-container" style={{ width: '100%', height: 200 }}>
      <h4 style={{ color: 'var(--text-secondary)', marginBottom: '10px' }}>{label}</h4>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--bg-card-border)" />
          <XAxis dataKey="timestamp" stroke="var(--text-muted)" tick={{ fontSize: 12 }} />
          <YAxis stroke="var(--text-muted)" tick={{ fontSize: 12 }} />
          <Tooltip 
            contentStyle={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--bg-card-border)' }}
            itemStyle={{ color: 'var(--text-primary)' }}
          />
          <Line type="monotone" dataKey={dataKey} stroke={color} strokeWidth={2} dot={false} isAnimationActive={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
