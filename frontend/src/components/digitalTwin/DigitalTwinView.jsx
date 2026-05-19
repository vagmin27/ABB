import React, { useRef } from 'react';
import { getMeta, getStatusTone } from '../../utils/telemetryHelpers';
import { MAP_LAYOUTS, MAP_MODES, ECOSYSTEM_COLUMNS } from '../../constants/mapLayouts';
import { toNumber } from '../../utils/formatters';
import { clamp } from '../../utils/calculations';

function getMapCoords(machine, meta, index, layout) {
  if (layout !== 'ecosystem') {
    return {
      cx: toNumber(meta.cx, 18 + (index % 4) * 20),
      cy: toNumber(meta.cy, 24 + (index % 3) * 20),
    };
  }

  const typeColumn = {
    Pump: 1, Reactor: 1, Valve: 2, Motor: 2, Compressor: 3, Chiller: 3,
  };
  const columnIndex = typeColumn[meta.type] ?? (meta.zone === 'D' ? 4 : meta.zone === 'A' ? 0 : 2);
  const column = ECOSYSTEM_COLUMNS[columnIndex] || ECOSYSTEM_COLUMNS[2];
  const rowSeed = (index * 17 + String(machine.id).length * 5) % 42;

  return {
    cx: column.x + (((index % 2) * 3) - 1.5),
    cy: 29 + rowSeed,
  };
}

export function DigitalTwinView({
  telemetry,
  role,
  mapLayer,
  setMapLayer,
  mapLayout,
  setMapLayout,
  selectedNodeId,
  setSelectedNodeId,
  nodeSettings,
  updateNodeSettings,
  resetNodeSettings,
  sendCommand,
}) {
  const stageRef = useRef(null);
  const dragRef = useRef(null);
  const draggedNodeRef = useRef(null);

  const activeMode = MAP_MODES.find(m => m.key === mapLayer) || MAP_MODES[0];
  const activeLayout = activeMode.layout || mapLayout || 'ecosystem';
  const layout = MAP_LAYOUTS[activeLayout] || MAP_LAYOUTS.ecosystem;

  const handlePointerDown = (event, machine) => {
    if (role !== 'engineer') {
      setSelectedNodeId(machine.id);
      return;
    }
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    event.currentTarget.setPointerCapture?.(event.pointerId);
    setSelectedNodeId(machine.id);
    dragRef.current = {
      id: machine.id,
      rect,
      startX: event.clientX,
      startY: event.clientY,
      moved: false,
    };
  };

  const handlePointerMove = (event) => {
    if (role !== 'engineer' || !dragRef.current) return;
    const drag = dragRef.current;
    const distance = Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY);
    if (distance < 4) return;
    drag.moved = true;
    draggedNodeRef.current = drag.id;
    const cx = clamp(((event.clientX - drag.rect.left) / drag.rect.width) * 100, 8, 92);
    const cy = clamp(((event.clientY - drag.rect.top) / drag.rect.height) * 100, 12, 88);
    updateNodeSettings(drag.id, { cx: Number(cx.toFixed(1)), cy: Number(cy.toFixed(1)) });
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  return (
    <div className={`floor-plan premium-map operations-map map-${activeLayout} layer-${mapLayer} ${role === 'engineer' ? 'engineer-map' : ''}`}>
      <div className="map-controls glass-panel">
        <div className="map-modes">
          {MAP_MODES.map((mode) => {
            const Icon = mode.icon;
            return (
              <button
                key={mode.key}
                className={`map-mode-btn ${mapLayer === mode.key ? 'active' : ''}`}
                onClick={() => { setMapLayer(mode.key); setMapLayout(mode.layout); }}
                title={mode.description}
              >
                <Icon size={16} />
                <span>{mode.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div 
        className="map-stage" 
        ref={stageRef}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <svg className="map-routes" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d={layout.route} className="route-line" />
          <path d={layout.route} className="route-flow" />
        </svg>

        {activeLayout === 'ecosystem' && ECOSYSTEM_COLUMNS.map((col) => (
          <div key={col.key} className="ecosystem-column-marker" style={{ left: `${col.x}%` }}>
            <span className="col-label">{col.label}</span>
            <span className="col-sub">{col.subtitle}</span>
          </div>
        ))}

        {telemetry.map((machine, index) => {
          const meta = getMeta(machine.id);
          const tone = getStatusTone(machine);
          const isSelected = selectedNodeId === machine.id;
          const settings = nodeSettings[machine.id] || {};
          
          let coords = getMapCoords(machine, meta, index, activeLayout);
          if (settings.cx !== undefined && settings.cy !== undefined && activeLayout !== 'ecosystem') {
            coords = { cx: settings.cx, cy: settings.cy };
          }

          return (
            <div
              key={machine.id}
              className={`map-node tone-${tone} ${isSelected ? 'selected' : ''} ${machine.isShutdown ? 'shutdown' : ''} ${machine.synthetic ? 'synthetic' : ''}`}
              style={{
                left: `${coords.cx}%`,
                top: `${coords.cy}%`,
                zIndex: isSelected || draggedNodeRef.current === machine.id ? 100 : 10,
              }}
              onPointerDown={(e) => handlePointerDown(e, machine)}
            >
              <div className="node-pulse"></div>
              <div className="node-core">
                {machine.isShutdown ? 'OFF' : machine.ai_status === 'Normal' ? 'OK' : '!'}
              </div>
              <div className="node-label">
                <span className="nl-id">{meta.shortLabel}</span>
                <span className="nl-val">{toNumber(machine.severity_score)}/100</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
