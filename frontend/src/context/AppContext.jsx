import { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { getSavedMapNodeSettings, saveMapNodeSettings } from '../utils/storage';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [role, setRole] = useState('operator');
  const [mapLayer, setMapLayer] = useState('systems');
  const [mapLayout, setMapLayout] = useState('precision');
  const [nodeSettings, setNodeSettings] = useState(getSavedMapNodeSettings());

  const handleRoleToggle = useCallback(() => {
    setRole(prev => prev === 'operator' ? 'engineer' : 'operator');
  }, []);

  const updateNodeSettings = useCallback((id, settings) => {
    setNodeSettings(prev => {
      const next = { ...prev, [id]: { ...prev[id], ...settings } };
      saveMapNodeSettings(next);
      return next;
    });
  }, []);

  const resetNodeSettings = useCallback((id) => {
    setNodeSettings(prev => {
      const next = { ...prev };
      delete next[id];
      saveMapNodeSettings(next);
      return next;
    });
  }, []);

  const value = useMemo(() => ({
    role, setRole, handleRoleToggle,
    mapLayer, setMapLayer,
    mapLayout, setMapLayout,
    nodeSettings, updateNodeSettings, resetNodeSettings
  }), [role, mapLayer, mapLayout, nodeSettings, handleRoleToggle, updateNodeSettings, resetNodeSettings]);

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}
