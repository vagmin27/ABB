import React from 'react';
import HybridStatusWidget from './HybridStatusWidget';
import CloudEdgeSyncWidget from './CloudEdgeSyncWidget';
import ExplainableAIPanel from './ExplainableAIPanel';
import TelemetryCard from './TelemetryCard';
import './SCADAPanel.css';

const SCADAPanel = ({ telemetryData, syncStatus, activeMode }) => {
  return (
    <div className="scada-panel">
      <header className="scada-header glass-card glow">
        <h1 className="cyber-text">NEXUS HYBRID SCADA</h1>
        <div className="scada-status-row">
          <HybridStatusWidget mode={activeMode} />
          <CloudEdgeSyncWidget syncStatus={syncStatus} />
        </div>
      </header>

      <main className="scada-grid">
        <section className="telemetry-section">
          {telemetryData && telemetryData.map((data, index) => (
            <TelemetryCard key={index} data={data} />
          ))}
        </section>

        <aside className="ai-section">
          <ExplainableAIPanel telemetryData={telemetryData} />
        </aside>
      </main>
    </div>
  );
};

export default SCADAPanel;
