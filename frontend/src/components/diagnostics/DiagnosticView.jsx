import React from 'react';
import { GlassCard } from '../common/GlassCard';
import { MetricTile } from '../common/MetricTile';
import { MiniTrend } from '../common/MiniTrend';
import { Thermometer, Gauge, Radio, X, Brain, CheckCircle2, AlertTriangle, PlayCircle } from 'lucide-react';
import { getMeta, getStatusTone, buildCopilotNarrative, buildSystemAnalysis } from '../../utils/telemetryHelpers';
import { formatMetric, toNumber } from '../../utils/formatters';

export function DiagnosticView({ machine, history, onClose, role }) {
  if (!machine) return null;

  const meta = getMeta(machine.id);
  const tone = getStatusTone(machine);
  const copilot = buildCopilotNarrative(machine, meta);
  const analysis = buildSystemAnalysis(machine, meta);

  return (
    <GlassCard className={`diagnostic-view tone-${tone}`}>
      <div className="dv-header">
        <div className="dv-title">
          <h3>{machine.id}</h3>
          <span className="dv-subtitle">{meta.label} // Zone {meta.zone}</span>
        </div>
        <button className="dv-close" onClick={onClose}><X size={20} /></button>
      </div>

      <div className="dv-metrics">
        <MetricTile
          label="Temperature"
          value={formatMetric(machine.temperature, 1)}
          unit=" C"
          icon={Thermometer}
          anomaly={machine.anomaly_source === 'temperature'}
        />
        <MetricTile
          label="Pressure"
          value={formatMetric(machine.pressure, 1)}
          unit=" bar"
          icon={Gauge}
          anomaly={machine.anomaly_source === 'pressure'}
        />
        <MetricTile
          label="Vibration"
          value={formatMetric(machine.vibration, 2)}
          unit=" mm/s"
          icon={Radio}
          anomaly={machine.anomaly_source === 'vibration'}
        />
      </div>

      <div className="dv-trend-box">
        <MiniTrend data={history} tone={tone} />
      </div>

      <div className="dv-copilot">
        <div className="dv-copilot-header">
          <Brain size={18} className="copilot-icon" />
          <h4>NEXUS Copilot</h4>
        </div>
        
        <div className="copilot-narrative">
          <h5>{copilot.headline}</h5>
          <p className="copilot-summary">{copilot.summary}</p>
          
          <ul className="copilot-evidence">
            {copilot.evidence.map((ev, i) => (
              <li key={i}><CheckCircle2 size={12} className="ev-icon" /> {ev}</li>
            ))}
          </ul>
          
          <div className="copilot-action">
            <span className="action-label">Recommendation:</span>
            <p>{copilot.nextAction}</p>
          </div>
        </div>
      </div>

      {role === 'engineer' && (
        <div className="dv-analysis">
          <h4>System Analysis (Engineer Mode)</h4>
          <div className="analysis-grid">
            {analysis.map((item, i) => (
              <div key={i} className={`analysis-item tone-${item.tone}`}>
                <span className="ai-label">{item.label}</span>
                <span className="ai-value">{item.value}</span>
                <span className="ai-detail">{item.detail}</span>
              </div>
            ))}
          </div>
        </div>
      )}
      
      {/* Mock Timeline Replay Feature */}
      <div className="dv-timeline-mock">
        <button className="btn-outline">
          <PlayCircle size={16}/> AI Timeline Replay
        </button>
      </div>

    </GlassCard>
  );
}
