import React from 'react';
import { cn } from '../../utils/cn';
import { motion } from 'framer-motion';

export const PulseIndicator = ({ status = 'online', size = 'md', className }) => {
  const sizeClasses = {
    sm: 'w-2 h-2',
    md: 'w-3 h-3',
    lg: 'w-4 h-4',
  };

  const statusConfig = {
    online: {
      color: 'bg-cyber-green',
      shadow: 'shadow-neon-green',
    },
    warning: {
      color: 'bg-cyber-amber',
      shadow: 'shadow-neon-amber',
    },
    critical: {
      color: 'bg-cyber-red',
      shadow: 'shadow-neon-red',
    },
    offline: {
      color: 'bg-gray-500',
      shadow: 'shadow-none',
    },
  };

  const currentConfig = statusConfig[status] || statusConfig.offline;

  return (
    <div className={cn('relative flex items-center justify-center', sizeClasses[size], className)}>
      {status !== 'offline' && (
        <motion.div
          className={cn('absolute rounded-full w-full h-full opacity-50', currentConfig.color)}
          animate={{ scale: [1, 2, 1], opacity: [0.5, 0, 0.5] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      )}
      <div className={cn('relative rounded-full w-full h-full', currentConfig.color, currentConfig.shadow)} />
    </div>
  );
};
