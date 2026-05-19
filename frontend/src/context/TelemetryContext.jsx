import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { io } from 'socket.io-client';
import { resolveBackendUrl } from '../utils/formatters';
import { getSavedVirtualMachines, saveVirtualMachines } from '../utils/storage';
import { createVirtualMachine, generateVirtualTelemetry, appendTelemetryHistory } from '../utils/telemetryHelpers';
import { DEFAULT_MACHINE_ORDER } from '../constants/machines';
import { STATUS_WEIGHT } from '../constants/status';

const TelemetryContext = createContext();

const BACKEND_URL = resolveBackendUrl();

export function TelemetryProvider({ children }) {
  const [socket, setSocket] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [telemetry, setTelemetry] = useState([]);
  const [history, setHistory] = useState({});
  const [virtualAssets, setVirtualAssets] = useState(getSavedVirtualMachines());
  const [lastUpdate, setLastUpdate] = useState(null);
  const [sortMode, setSortMode] = useState('layout');

  useEffect(() => {
    const s = io(BACKEND_URL);
    setSocket(s);

    s.on('connect', () => setIsConnected(true));
    s.on('disconnect', () => setIsConnected(false));

    s.on('telemetry', (data) => {
      setTelemetry(data);
      setHistory(prev => appendTelemetryHistory(prev, data));
      setLastUpdate(new Date().toISOString());
    });

    return () => s.disconnect();
  }, []);

  useEffect(() => {
    saveVirtualMachines(virtualAssets);
  }, [virtualAssets]);

  // Virtual telemetry tick
  useEffect(() => {
    if (virtualAssets.length === 0) return;
    const interval = setInterval(() => {
      const now = Date.now();
      const virtualData = virtualAssets.map(asset => generateVirtualTelemetry(asset, now));

      setTelemetry(prev => {
        const liveIds = prev.map(m => m.id);
        const combined = [...prev.filter(m => !m.synthetic), ...virtualData];
        return combined;
      });
      setHistory(prev => appendTelemetryHistory(prev, virtualData));
    }, 2000);
    return () => clearInterval(interval);
  }, [virtualAssets]);

  const addVirtualMachine = useCallback((type) => {
    setVirtualAssets(prev => {
      const next = [...prev, createVirtualMachine(prev.length, type)];
      return next;
    });
  }, []);

  const removeVirtualMachine = useCallback((id) => {
    setVirtualAssets(prev => prev.filter(m => m.id !== id));
    setTelemetry(prev => prev.filter(m => m.id !== id));
  }, []);

  const clearAllVirtualMachines = useCallback(() => {
    setVirtualAssets([]);
    setTelemetry(prev => prev.filter(m => !m.synthetic));
  }, []);

  const sendCommand = useCallback((command, payload) => {
    if (socket && isConnected) {
      socket.emit(command, payload);
    }
  }, [socket, isConnected]);

  const sortedTelemetry = useMemo(() => {
    if (sortMode === 'layout') {
      return [...telemetry].sort((a, b) => {
        const idxA = DEFAULT_MACHINE_ORDER.indexOf(a.id);
        const idxB = DEFAULT_MACHINE_ORDER.indexOf(b.id);
        const sa = idxA === -1 ? 999 : idxA;
        const sb = idxB === -1 ? 999 : idxB;
        if (sa !== sb) return sa - sb;
        return a.id.localeCompare(b.id);
      });
    }
    return [...telemetry].sort((a, b) => {
      if (a.isShutdown !== b.isShutdown) return a.isShutdown ? 1 : -1;
      const weightA = STATUS_WEIGHT[a.ai_status] || 0;
      const weightB = STATUS_WEIGHT[b.ai_status] || 0;
      if (weightA !== weightB) return weightB - weightA;
      return b.severity_score - a.severity_score;
    });
  }, [telemetry, sortMode]);

  const value = useMemo(() => ({
    isConnected,
    telemetry: sortedTelemetry,
    history,
    lastUpdate,
    virtualAssets,
    addVirtualMachine,
    removeVirtualMachine,
    clearAllVirtualMachines,
    sendCommand,
    sortMode,
    setSortMode,
    BACKEND_URL
  }), [isConnected, sortedTelemetry, history, lastUpdate, virtualAssets, addVirtualMachine, removeVirtualMachine, clearAllVirtualMachines, sendCommand, sortMode, BACKEND_URL]);

  return (
    <TelemetryContext.Provider value={value}>
      {children}
    </TelemetryContext.Provider>
  );
}

export function useTelemetry() {
  return useContext(TelemetryContext);
}