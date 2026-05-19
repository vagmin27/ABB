import React from 'react';
import './TelemetryCard.css';

const TelemetryCard = ({ data }) => {
  if (!data) return null;

  return (
    <div className={`telemetry-card glass-card ${data.isShutdown ? 'shutdown' : ''} ${data.is_anomaly ? 'glow-rule' : ''}`}>
      <div className="telemetry-header">
        <h3 className="machine-name">MACHINE {data.id}</h3>
        {data.isShutdown && <span className="badge-critical">SHUTDOWN</span>}
      </div>
      
      <div className="telemetry-body">
        <div className="metric-row">
          <span className="metric-label">TEMP</span>
          <div className="metric-value-container">
            <span className={`metric-value ${data.temperature > 80 ? 'text-critical' : 'text-primary'}`}>
              {data.temperature?.toFixed(1)}
            </span>
            <span className="metric-unit">°C</span>
          </div>
        </div>
        
        <div className="metric-row">
          <span className="metric-label">PRESS</span>
          <div className="metric-value-container">
            <span className="metric-value text-primary">
              {data.pressure?.toFixed(1)}
            </span>
            <span className="metric-unit">PSI</span>
          </div>
        </div>
        
        <div className="metric-row">
          <span className="metric-label">VIBE</span>
          <div className="metric-value-container">
            <span className={`metric-value ${data.vibration > 15 ? 'text-warning' : 'text-primary'}`}>
              {data.vibration?.toFixed(2)}
            </span>
            <span className="metric-unit">mm/s</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TelemetryCard;
