import React from 'react';
import { GlassCard } from '../common/GlassCard';
import { Brain, AlertTriangle, CheckCircle } from 'lucide-react';

export function AIInsightsPanel({ machineId, insights, status }) {
  const isWarning = status === 'Warning' || status === 'Critical';

  return (
    <GlassCard className="ai-insights-panel" style={{ borderLeft: isWarning ? '4px solid var(--status-critical)' : '4px solid var(--status-operational)' }}>
      <div className="card-header" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Brain size={20} color="var(--accent-primary)" />
        <h3>AI Insights</h3>
      </div>
      <div className="card-body">
        {insights ? (
          <div>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '10px' }}>
              {isWarning ? <AlertTriangle size={16} color="var(--status-critical)" /> : <CheckCircle size={16} color="var(--status-operational)" />}
              {' '} {insights.summary || 'Operating within normal parameters.'}
            </p>
            {insights.recommendations && (
              <ul style={{ paddingLeft: '20px', color: 'var(--text-primary)', fontSize: '0.9rem' }}>
                {insights.recommendations.map((rec, i) => (
                  <li key={i}>{rec}</li>
                ))}
              </ul>
            )}
          </div>
        ) : (
          <p style={{ color: 'var(--text-muted)' }}>Loading AI analysis...</p>
        )}
      </div>
    </GlassCard>
  );
}
