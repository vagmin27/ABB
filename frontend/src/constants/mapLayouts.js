import { Radar, Route, Layers } from 'lucide-react';

export const MAP_LAYOUTS = {
  ecosystem: {
    label: 'Ecosystem Chain',
    route: 'M8 50 H22 C30 50 31 24 42 24 H58 C69 24 70 50 78 50 H92 M42 24 C36 56 42 78 52 78 H70',
  },
  precision: {
    label: 'Precision Grid',
    route: 'M15 76 C30 56 42 65 50 52 C59 35 70 42 84 25',
  },
  process: {
    label: 'Process Flow',
    route: 'M12 34 C26 24 34 74 48 64 C62 54 68 30 88 46',
  },
  command: {
    label: 'Command Deck',
    route: 'M12 50 H34 L50 24 L66 50 H88 M50 24 V82',
  },
};

export const MAP_MODES = [
  { key: 'risk', label: 'Risk Command', description: 'AI severity, anomaly source, and response priority.', icon: Radar, layout: 'ecosystem' },
  { key: 'flow', label: 'Flow Route', description: 'Process movement and upstream/downstream dependencies.', icon: Route, layout: 'process' },
  { key: 'systems', label: 'System Zones', description: 'Zones, criticality, and machine families.', icon: Layers, layout: 'precision' },
];

export const ECOSYSTEM_COLUMNS = [
  { key: 'inputs', label: 'Inputs', subtitle: 'Materials / feed', x: 12, zones: ['A'] },
  { key: 'process', label: 'Process Core', subtitle: 'Pumps / reactors', x: 32, zones: ['A', 'C'] },
  { key: 'control', label: 'Control', subtitle: 'Valves / drives', x: 52, zones: ['B', 'C'] },
  { key: 'utilities', label: 'Utilities', subtitle: 'Air / cooling', x: 72, zones: ['B', 'D'] },
  { key: 'delivery', label: 'Output', subtitle: 'Distribution', x: 90, zones: ['D'] },
];
