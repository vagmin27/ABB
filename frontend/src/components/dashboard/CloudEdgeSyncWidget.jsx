import React from 'react';
import './CloudEdgeSyncWidget.css';

const CloudEdgeSyncWidget = ({ syncStatus }) => {
  const isOnline = syncStatus?.isOnline ?? true;
  const bufferCount = syncStatus?.bufferedCount ?? 0;

  return (
    <div className={`sync-widget glass-card ${isOnline ? 'border-online' : 'border-offline'}`}>
      <div className="sync-header">
        <span className="sync-title">SYNC STATUS</span>
        <span className={`sync-state ${isOnline ? 'text-online' : 'text-offline'}`}>
          {isOnline ? 'ONLINE' : 'OFFLINE (EDGE CACHE)'}
        </span>
      </div>
      {!isOnline && (
        <div className="sync-buffer">
          <span>Queued:</span>
          <span className="buffer-count">{bufferCount}</span>
        </div>
      )}
    </div>
  );
};

export default CloudEdgeSyncWidget;
