import { MACHINE_TYPES, MACHINE_META } from '../constants/machines';
import { getZoneCoords } from './calculations';
import { formatTime, formatMetric, toNumber } from './formatters';

export function createVirtualMachine(count, type = 'Pump') {
  const profile = MACHINE_TYPES[type] || MACHINE_TYPES.Pump;
  const zones = ['A', 'B', 'C', 'D'];
  const zone = zones[count % zones.length];
  const coords = getZoneCoords(zone, count + 2);
  const serial = String(count + 1).padStart(2, '0');

  return {
    id: `SIM_${type.toUpperCase().slice(0, 3)}_${serial}`,
    label: `${profile.labelPrefix} ${serial}`,
    shortLabel: `${type.slice(0, 4).toUpperCase()} ${serial}`,
    type,
    zone,
    criticality: count % 3 === 0 ? 'High' : 'Medium',
    cx: coords.cx,
    cy: coords.cy,
    createdAt: Date.now(),
    phase: Math.random() * Math.PI * 2,
    drift: 0.65 + Math.random() * 0.7,
    riskBias: 0.7 + Math.random() * 0.8,
    synthetic: true,
  };
}

export function generateVirtualTelemetry(asset, now = Date.now()) {
  const profile = MACHINE_TYPES[asset.type] || MACHINE_TYPES.Pump;
  const age = Math.max((now - asset.createdAt) / 1000, 0);
  const wave = Math.sin(age / profile.period + asset.phase);
  const secondary = Math.cos(age / (profile.period * 0.55) + asset.phase * 1.7);
  const riskPulse = Math.max(0, Math.sin(age / 31 + asset.phase * 2.4) - 0.72) * asset.riskBias;
  const noise = () => (Math.random() - 0.5);

  const temperature = profile.baseTemp * (1 + wave * 0.045 + secondary * 0.018 + riskPulse * 0.34) + noise() * 1.2;
  const pressure = Math.max(0.1, profile.basePressure * (1 + secondary * 0.05 + wave * 0.018 + riskPulse * 0.28) + noise() * 2.6);
  const vibration = Math.max(0.05, profile.baseVibration * (1 + wave * 0.08 + riskPulse * 0.95) + noise() * 0.12);

  const tempDev = Math.abs(temperature - profile.baseTemp) / Math.max(profile.baseTemp, 1);
  const pressureDev = Math.abs(pressure - profile.basePressure) / Math.max(profile.basePressure, 1);
  const vibrationDev = Math.abs(vibration - profile.baseVibration) / Math.max(profile.baseVibration, 0.2);
  const maxDev = Math.max(tempDev, pressureDev, vibrationDev);
  const severityScore = Math.max(4, Math.min(96, Math.round(maxDev * 175 + riskPulse * 52 + asset.drift * 8)));
  const aiStatus = severityScore > 72 ? 'Critical' : severityScore > 42 ? 'Warning' : 'Normal';
  const anomalySource = aiStatus === 'Normal' ? 'none' : (maxDev === tempDev ? 'temperature' : maxDev === vibrationDev ? 'vibration' : 'pressure');

  return {
    id: asset.id,
    timestamp: new Date(now).toISOString(),
    temperature,
    pressure,
    vibration,
    ai_status: aiStatus,
    severity_score: severityScore,
    anomaly_source: anomalySource,
    isShutdown: false,
    synthetic: true,
    copilot: aiStatus === 'Normal' ? null : {
      probability: Math.min(94, Math.max(58, Math.round(54 + severityScore * 0.42))),
      failure_mode: profile.failureMode,
      recommendation: profile.recommendation,
    },
  };
}

export function appendTelemetryHistory(prev, data) {
  const next = { ...prev };

  data.forEach((machine) => {
    const existing = next[machine.id] ? [...next[machine.id]] : [];
    existing.push({
      time: formatTime(machine.timestamp),
      temp: toNumber(machine.temperature),
      pressure: toNumber(machine.pressure),
      vibration: toNumber(machine.vibration),
    });
    if (existing.length > 24) existing.shift();
    next[machine.id] = existing;
  });

  return next;
}

export function getMeta(id, registry = MACHINE_META) {
  return registry[id] || MACHINE_META[id] || {
    label: id,
    type: 'Machine',
    zone: 'Unassigned',
    criticality: 'Medium',
    shortLabel: id,
  };
}

export function getStatusTone(machine) {
  if (!machine) return 'neutral';
  if (machine.isShutdown) return 'offline';
  if (machine.ai_status === 'Critical') return 'critical';
  if (machine.ai_status === 'Warning') return 'warning';
  if (machine.ai_status === 'Normal') return 'normal';
  return 'neutral';
}

export function buildSystemAnalysis(machine, meta) {
  if (!machine) return [];

  const source = machine.anomaly_source === 'none' ? 'model confidence' : machine.anomaly_source;
  const severity = toNumber(machine.severity_score);
  const isCritical = machine.ai_status === 'Critical';
  const isSynthetic = machine.synthetic;
  const context = meta.type === 'Valve'
    ? 'Flow control and actuator response'
    : meta.type === 'Pump'
      ? 'Hydraulic feed stability'
      : meta.type === 'Compressor'
        ? 'Utility air and surge margin'
        : meta.type === 'Motor'
          ? 'Rotating equipment health'
          : 'Process stability';

  return [
    {
      label: 'Why',
      value: `${source} deviated from the learned ${meta.type.toLowerCase()} baseline.`,
      detail: isSynthetic ? 'Generated behavior model is drifting into a risk pulse.' : 'AI layer compared the latest sample against trained normal operating bands.',
      tone: isCritical ? 'critical' : machine.ai_status === 'Warning' ? 'warning' : 'normal',
    },
    {
      label: 'Where',
      value: `Zone ${meta.zone} / ${context}`,
      detail: `Asset criticality is ${meta.criticality.toLowerCase()}, so the event is prioritized against nearby process dependencies.`,
      tone: 'neutral',
    },
    {
      label: 'Impact',
      value: severity > 70 ? 'High process interruption risk' : severity > 42 ? 'Early degradation signal' : 'Within control envelope',
      detail: `Severity ${severity}/100 is driven mostly by ${source}.`,
      tone: isCritical ? 'critical' : machine.ai_status === 'Warning' ? 'warning' : 'normal',
    },
  ];
}

export function buildCopilotNarrative(machine, meta) {
  if (!machine) {
    return {
      headline: 'No machine selected',
      summary: 'Select an asset to generate a contextual diagnosis.',
      evidence: [],
      nextAction: 'Select a machine from the map or grid.',
    };
  }

  const profile = MACHINE_TYPES[meta.type] || MACHINE_TYPES.Pump;
  const severity = toNumber(machine.severity_score);
  const source = machine.anomaly_source && machine.anomaly_source !== 'none' ? machine.anomaly_source : 'baseline variance';
  const status = machine.isShutdown ? 'Offline' : machine.ai_status;
  const tempDelta = toNumber(machine.temperature) - profile.baseTemp;
  const pressureDelta = toNumber(machine.pressure) - profile.basePressure;
  const vibrationDelta = toNumber(machine.vibration) - profile.baseVibration;
  const strongest = [
    ['temperature', tempDelta, 'C'],
    ['pressure', pressureDelta, 'bar'],
    ['vibration', vibrationDelta, 'mm/s'],
  ].sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]))[0];
  const direction = strongest[1] >= 0 ? 'above' : 'below';
  const formattedDelta = `${Math.abs(strongest[1]).toFixed(strongest[0] === 'vibration' ? 2 : 1)} ${strongest[2]}`;

  if (machine.isShutdown) {
    return {
      headline: `${meta.shortLabel} is isolated from operation`,
      summary: `Zone ${meta.zone} is holding ${meta.type.toLowerCase()} output in a safe state. Telemetry is intentionally low because the asset is shut down, not because the AI model lost signal.`,
      evidence: [
        `Temperature is ${formatMetric(machine.temperature, 1)} C during cooldown.`,
        `Pressure is ${formatMetric(machine.pressure, 1)} bar after isolation.`,
        `Vibration is ${formatMetric(machine.vibration, 2)} mm/s, consistent with an idle machine.`,
      ],
      nextAction: 'Use Engineer Controls to turn the machine back on after local checks are complete.',
    };
  }

  if (status === 'Normal') {
    return {
      headline: `${meta.shortLabel} is inside its learned operating envelope`,
      summary: `The strongest movement is ${strongest[0]}, currently ${formattedDelta} ${direction} the ${meta.type.toLowerCase()} baseline. Severity is ${severity}/100, so this is being kept as watch telemetry rather than an active fault.`,
      evidence: [
        `Zone ${meta.zone} ${meta.type.toLowerCase()} baseline remains stable.`,
        `Current risk is ${severity}/100 with ${source} as the leading signal.`,
        `${meta.criticality} criticality keeps this asset visible in the command view.`,
      ],
      nextAction: 'Keep monitoring. No shutdown recommendation is generated for this state.',
    };
  }

  const impact = status === 'Critical'
    ? 'could interrupt the connected process path if it keeps climbing'
    : 'looks like an early degradation pattern that should be checked before it becomes a trip event';

  return {
    headline: machine.copilot?.failure_mode || `${source} deviation on ${meta.shortLabel}`,
    summary: `${meta.shortLabel} in Zone ${meta.zone} is showing ${source} behavior. ${strongest[0]} is ${formattedDelta} ${direction} the expected ${meta.type.toLowerCase()} band, and severity ${severity}/100 ${impact}.`,
    evidence: [
      `${strongest[0]} is the strongest deviation in the latest sample.`,
      `The asset is ${meta.criticality.toLowerCase()} criticality within ${meta.label}.`,
      machine.synthetic ? 'This is generated by the virtual behavior model.' : 'This is from live telemetry evaluated by the AI layer.',
    ],
    nextAction: machine.copilot?.recommendation || `Inspect ${meta.label} and verify ${source} with local instrumentation.`,
  };
}
