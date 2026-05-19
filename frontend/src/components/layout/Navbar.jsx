import React from 'react';
import { Zap, Wifi, WifiOff, ShieldAlert, Cpu } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { useTelemetry } from '../../context/TelemetryContext';
import '../../styles/components/layout.css';

export function Navbar() {
  const { role, handleRoleToggle } = useAppContext();
  const { isConnected, telemetry } = useTelemetry();

  const activeAlerts = telemetry.filter(m => m.ai_status !== 'Normal').length;

  return (
    <header className="nexus-navbar">
      <div className="navbar-left">
        <h1 className="nexus-logo">
          NEXUS <span>// O.S.</span>
        </h1>
        <div className="system-status-indicator">
          {isConnected ? (
            <span className="status-badge connected">
              <Wifi size={14} /> SYS_ONLINE
            </span>
          ) : (
            <span className="status-badge disconnected">
              <WifiOff size={14} /> SYS_OFFLINE
            </span>
          )}
        </div>
      </div>

      <div className="navbar-center">
        {activeAlerts > 0 && (
          <div className="global-alert-pulse">
            <ShieldAlert size={16} />
            <span>{activeAlerts} ACTIVE ALERTS</span>
          </div>
        )}
      </div>

      <div className="navbar-right">
        <div className="role-toggle-container">
          <span className={`role-label ${role === 'operator' ? 'active' : ''}`}>OPERATOR</span>
          <button 
            className={`role-switch ${role === 'engineer' ? 'engineer-mode' : ''}`}
            onClick={handleRoleToggle}
            title="Toggle Role"
          >
            <div className="switch-handle">
              {role === 'engineer' ? <Cpu size={14} /> : <Zap size={14} />}
            </div>
          </button>
          <span className={`role-label ${role === 'engineer' ? 'active engineer-text' : ''}`}>ENGINEER</span>
        </div>
      </div>
    </header>
  );
}
