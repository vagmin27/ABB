export const FALLBACK_BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:4000';

export function normalizeUrl(url) {
  return String(url || '').trim().replace(/\/+$/, '');
}

export function resolveBackendUrl() {
  if (typeof window === 'undefined') return normalizeUrl(FALLBACK_BACKEND_URL);

  const params = new URLSearchParams(window.location.search);
  const urlFromQuery = params.get('backend');

  try {
    if (urlFromQuery) {
      window.localStorage.setItem('nexusBackendUrl', normalizeUrl(urlFromQuery));
      return normalizeUrl(urlFromQuery);
    }

    const savedUrl = window.localStorage.getItem('nexusBackendUrl');
    return normalizeUrl(savedUrl || FALLBACK_BACKEND_URL);
  } catch {
    return normalizeUrl(urlFromQuery || FALLBACK_BACKEND_URL);
  }
}

export function toNumber(value, fallback = 0) {
  const next = Number(value);
  return Number.isFinite(next) ? next : fallback;
}

export function formatMetric(value, digits = 1) {
  return toNumber(value).toFixed(digits);
}

export function formatTime(timestamp, options = { hour: '2-digit', minute: '2-digit', second: '2-digit' }) {
  if (!timestamp) return '--';
  const date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) return '--';
  return date.toLocaleTimeString([], options);
}
