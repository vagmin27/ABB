import React from 'react';
import { GlassCard } from '../common/GlassCard';

export function ScadaDiagram({ telemetry }) {
  // A simple placeholder for a SCADA HMI diagram
  return (
    <GlassCard className="scada-diagram" style={{ height: '300px', display: 'flex', flexDirection: 'column' }}>
      <div className="card-header">
        <h3>SCADA HMI Overview</h3>
      </div>
      <div className="card-body" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
        <svg width="100%" height="100%" viewBox="0 0 400 200" preserveAspectRatio="xMidYMid meet">
          {/* Main Pipeline */}
          <line x1="50" y1="100" x2="350" y2="100" stroke="var(--accent-secondary)" strokeWidth="4" />
          
          {/* Nodes */}
          {telemetry.slice(0, 3).map((node, index) => {
            const cx = 100 + (index * 100);
            const isWarning = node.ai_status === 'Warning' || node.ai_status === 'Critical';
            const color = isWarning ? 'var(--status-critical)' : 'var(--status-operational)';
            
            return (
              <g key={node.id}>
                <circle cx={cx} cy="100" r="15" fill={color} stroke="var(--bg-card)" strokeWidth="2" />
                <text x={cx} y="130" fill="var(--text-primary)" fontSize="10" textAnchor="middle">{node.id}</text>
                <text x={cx} y="145" fill="var(--text-muted)" fontSize="8" textAnchor="middle">{node.temperature?.toFixed(1)}°C</text>
              </g>
            );
          })}
        </svg>
      </div>
    </GlassCard>
  );
}
