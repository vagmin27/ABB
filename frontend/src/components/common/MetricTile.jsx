import React from 'react';

export function MetricTile({ label, value, unit, anomaly, icon: Icon }) {
  return (
    <div className={`metric-box ${anomaly ? 'metric-anomaly' : ''}`}>
      <div className="metric-label-row">
        {Icon && <Icon className="metric-icon" />}
        <span className="metric-label">{label}</span>
      </div>
      <div className="metric-value">
        {value}
        <span className="metric-unit">{unit}</span>
      </div>
    </div>
  );
}
