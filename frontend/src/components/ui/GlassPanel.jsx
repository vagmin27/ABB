import React from 'react';
import { cn } from '../../utils/cn';
import { motion } from 'framer-motion';

export const GlassPanel = ({ 
  children, 
  className, 
  hoverGlow = 'none', 
  animate = true, 
  ...props 
}) => {
  const glowClasses = {
    none: '',
    cyan: 'hover:shadow-neon-cyan hover:border-cyber-cyan/50 transition-shadow duration-300',
    red: 'hover:shadow-neon-red hover:border-cyber-red/50 transition-shadow duration-300',
    amber: 'hover:shadow-neon-amber hover:border-cyber-amber/50 transition-shadow duration-300',
    green: 'hover:shadow-neon-green hover:border-cyber-green/50 transition-shadow duration-300',
  };

  const Component = animate ? motion.div : 'div';
  
  const motionProps = animate ? {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  } : {};

  return (
    <Component
      className={cn(
        'relative overflow-hidden rounded-xl',
        'bg-cyber-panel/40 backdrop-blur-md',
        'border border-white/10',
        glowClasses[hoverGlow],
        className
      )}
      {...motionProps}
      {...props}
    >
      {/* Subtle glass reflection overlay */}
      <div className="absolute inset-0 bg-glass pointer-events-none opacity-50" />
      
      {/* Content */}
      <div className="relative z-10 p-4 h-full">
        {children}
      </div>
    </Component>
  );
};
