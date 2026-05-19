import React from 'react';
import { GlassCard } from '../common/GlassCard';
import { AlertTriangle, AlertCircle, ShieldAlert, Thermometer, Gauge, Radio, Clock } from 'lucide-react';
import { formatTime, formatMetric, toNumber } from '../../utils/formatters';

export function AlertPanel({ telemetry, onInvestigate }) {
  const alerts = telemetry.filter(m => m.ai_status !== 'Normal' && !m.isShutdown);
  
  // Sort alerts by severity descending
  alerts.sort((a, b) => b.severity_score - a.severity_score);

  if (alerts.length === 0) {
    return (
      <GlassCard className="alert-panel empty-alerts">
        <ShieldAlert className="empty-icon" size={48} />
        <h3>System Stable</h3>
        <p>No active anomalies detected across the network.</p>
      </GlassCard>
    );
  }

  return (
    <div className="alert-panel-container">
      <div className="alert-panel-header">
        <div className="alert-pulse-indicator"></div>
        <h3>Active Alerts ({alerts.length})</h3>
      </div>
      <div className="alert-list">
        {alerts.map(alert => {
          const isCritical = alert.ai_status === 'Critical';
          const Icon = isCritical ? AlertTriangle : AlertCircle;
          
          return (
            <GlassCard 
              key={alert.id} 
              className={`alert-item ${isCritical ? 'critical' : 'warning'}`}
              onClick={() => onInvestigate(alert.id)}
            >
              <div className="alert-item-header">
                <Icon size={18} className="alert-icon" />
                <span className="alert-id">{alert.id}</span>
                <span className="alert-time">{formatTime(alert.timestamp, {hour: '2-digit', minute:'2-digit'})}</span>
              </div>
              
              <div className="alert-item-body">
                <p className="alert-score">Severity: <strong>{toNumber(alert.severity_score)}/100</strong></p>
                <div className="alert-source">
                  {alert.anomaly_source === 'temperature' && <><Thermometer size={14} /> Temp: {formatMetric(alert.temperature)} C</>}
                  {alert.anomaly_source === 'pressure' && <><Gauge size={14} /> Press: {formatMetric(alert.pressure)} bar</>}
                  {alert.anomaly_source === 'vibration' && <><Radio size={14} /> Vib: {formatMetric(alert.vibration)} mm/s</>}
                </div>
              </div>
              
              {alert.copilot && (
                <div className="alert-copilot-preview">
                  {alert.copilot.failure_mode}
                </div>
              )}
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
}
