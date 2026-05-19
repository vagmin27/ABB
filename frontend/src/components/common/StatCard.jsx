import React from 'react';

export function StatCard({ icon: Icon, label, value, detail, tone = 'neutral' }) {
  return (
    <div className={`stat-card tone-${tone}`}>
      <div className="stat-icon-wrap">
        <Icon className="stat-icon" />
      </div>
      <div>
        <p className="stat-label">{label}</p>
        <strong className="stat-value">{value}</strong>
        <span className="stat-detail">{detail}</span>
      </div>
    </div>
  );
}
