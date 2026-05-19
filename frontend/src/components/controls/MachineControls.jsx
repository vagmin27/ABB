import React from 'react';
import { GlassCard } from '../common/GlassCard';
import { Power, RotateCcw, Activity } from 'lucide-react';
import { getMeta } from '../../utils/telemetryHelpers';

export function MachineControls({ telemetry, selectedNodeId, sendCommand, role }) {
  if (role !== 'engineer') return null;

  const selectedMachine = telemetry.find(m => m.id === selectedNodeId);

  return (
    <GlassCard className="machine-controls engineer-panel">
      <div className="panel-header">
        <Activity size={18} className="header-icon" />
        <h3>Operator Override</h3>
      </div>
      
      {!selectedMachine ? (
        <div className="empty-controls">Select an asset on the map to override controls.</div>
      ) : (
        <div className="control-actions">
          <div className="selected-target">
            Target: <strong>{selectedMachine.id}</strong>
            <span className="target-status">
              {selectedMachine.isShutdown ? 'OFFLINE' : 'ONLINE'}
            </span>
          </div>

          <div className="action-buttons">
            <button
              className={`btn-control btn-shutdown ${selectedMachine.isShutdown ? 'disabled' : ''}`}
              onClick={() => sendCommand('command:shutdown', { machineId: selectedMachine.id })}
              disabled={selectedMachine.isShutdown}
            >
              <Power size={16} />
              EMERGENCY SHUTDOWN
            </button>
            
            <button
              className={`btn-control btn-restart ${!selectedMachine.isShutdown ? 'disabled' : ''}`}
              onClick={() => sendCommand('command:restart', { machineId: selectedMachine.id })}
              disabled={!selectedMachine.isShutdown}
            >
              <RotateCcw size={16} />
              RESTART SEQUENCE
            </button>
          </div>
          
          <div className="override-warning">
            Override commands bypass AI layer recommendations. Action will be logged.
          </div>
        </div>
      )}
    </GlassCard>
  );
}
