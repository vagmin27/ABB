import React from 'react';
import { toNumber } from '../../utils/formatters';

export function MiniTrend({ data, metric = 'temp', tone = 'normal' }) {
  const values = (data || [])
    .map((item) => toNumber(item[metric], NaN))
    .filter((value) => Number.isFinite(value))
    .slice(-14);
  const min = values.length ? Math.min(...values) : 0;
  const max = values.length ? Math.max(...values) : 1;
  const range = max - min || 1;

  return (
    <div className={`mini-trend tone-${tone}`} aria-label="Recent machine trend">
      <span className="mini-trend-label">Trend</span>
      <div className="trend-bars">
        {values.length === 0 ? (
          <span className="trend-placeholder">Collecting</span>
        ) : values.map((value, index) => (
          <span
            key={`${metric}-${index}-${value}`}
            className="trend-bar"
            style={{ height: `${26 + ((value - min) / range) * 68}%` }}
          />
        ))}
      </div>
    </div>
  );
}
