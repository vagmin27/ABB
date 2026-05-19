import React from 'react';
import '../../styles/components/glasscard.css';

export function GlassCard({ children, className = '', glow = false, ...props }) {
  return (
    <div className={`glass-card ${glow ? 'glow' : ''} ${className}`} {...props}>
      {children}
    </div>
  );
}
