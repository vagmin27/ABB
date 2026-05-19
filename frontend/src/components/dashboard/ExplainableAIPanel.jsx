import React from 'react';
import './ExplainableAIPanel.css';

const ExplainableAIPanel = ({ telemetryData }) => {
  if (!telemetryData || telemetryData.length === 0) {
    return (
      <div className="xai-panel glass-card">
        <h3>AI Insights</h3>
        <p>Waiting for telemetry...</p>
      </div>
    );
  }

  return (
    <div className="xai-panel glass-card">
      <h3 className="cyber-title">AI ENGINE ANALYSIS</h3>
      
      <div className="xai-content">
        {telemetryData.map((data, idx) => (
          <div key={idx} className={`xai-item ${data.is_anomaly ? 'xai-anomaly glow-rule' : ''}`}>
            <div className="xai-header">
              <span className="xai-machine">MACHINE {data.id}</span>
              <span className={`xai-status ${data.ai_status?.toLowerCase()}`}>
                {data.ai_status || 'Unknown'}
              </span>
            </div>
            
            <div className="xai-metrics">
              <div className="xai-metric">
                <span className="label">Confidence</span>
                <span className="value">{((data.confidence_score || 0) * 100).toFixed(1)}%</span>
              </div>
              <div className="xai-metric">
                <span className="label">Fail Prob</span>
                <span className="value text-warning">{((data.failure_probability || 0) * 100).toFixed(1)}%</span>
              </div>
            </div>

            {data.is_anomaly && (
              <div className="xai-reasoning">
                <span className="label">Root Cause:</span>
                <span className="value text-critical">High deviation in {data.anomaly_source || 'sensors'}</span>
              </div>
            )}
            
            {data.copilot && (
              <div className="xai-recommendation">
                <strong>Action: </strong>{data.copilot}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExplainableAIPanel;
