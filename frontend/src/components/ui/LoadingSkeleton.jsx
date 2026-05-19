import React from 'react';
import { cn } from '../../utils/cn';

export const LoadingSkeleton = ({ className, type = 'rect', ...props }) => {
  const baseClass = "animate-pulse bg-cyber-panel/50 border border-white/5 relative overflow-hidden";
  
  const typeClasses = {
    rect: 'rounded-xl',
    circle: 'rounded-full',
    text: 'h-4 w-3/4 rounded-sm',
  };

  return (
    <div className={cn(baseClass, typeClasses[type], className)} {...props}>
      <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-cyber-cyan/10 to-transparent animate-shimmer" />
    </div>
  );
};
