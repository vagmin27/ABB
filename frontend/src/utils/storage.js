const STORAGE_KEY_VIRTUAL_ASSETS = 'nexusVirtualMachines';
const STORAGE_KEY_MAP_NODE_SETTINGS = 'nexusMapNodeSettings';

export function getSavedVirtualMachines() {
  if (typeof window === 'undefined') return [];

  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY_VIRTUAL_ASSETS) || '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export function saveVirtualMachines(machines) {
  if (typeof window === 'undefined') return;

  try {
    window.localStorage.setItem(STORAGE_KEY_VIRTUAL_ASSETS, JSON.stringify(machines));
  } catch {
    // Local storage is optional for the simulator.
  }
}

export function getSavedMapNodeSettings() {
  if (typeof window === 'undefined') return {};

  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY_MAP_NODE_SETTINGS) || '{}');
    return saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {};
  } catch {
    return {};
  }
}

export function saveMapNodeSettings(settings) {
  if (typeof window === 'undefined') return;

  try {
    window.localStorage.setItem(STORAGE_KEY_MAP_NODE_SETTINGS, JSON.stringify(settings));
  } catch {
    // Node layout personalization is optional.
  }
}
