export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export function getZoneCoords(zone, index = 0) {
  const ranges = {
    A: { x: [16, 42], y: [20, 44] },
    B: { x: [58, 84], y: [20, 44] },
    C: { x: [16, 42], y: [62, 84] },
    D: { x: [58, 84], y: [62, 84] },
  };
  const range = ranges[zone] || ranges.A;
  const xSpan = range.x[1] - range.x[0];
  const ySpan = range.y[1] - range.y[0];
  const x = range.x[0] + ((index * 11) % xSpan);
  const y = range.y[0] + ((index * 7) % ySpan);
  return { cx: x, cy: y };
}
