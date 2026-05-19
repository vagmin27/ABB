import React from 'react';
import { motion } from 'framer-motion';

export const ScadaLayout = ({ children, header, sidebar }) => {
  return (
    <div className="min-h-screen bg-cyber-bg text-gray-100 flex overflow-hidden font-sans">
      {/* Sidebar - Optional */}
      {sidebar && (
        <motion.aside 
          initial={{ x: -300 }}
          animate={{ x: 0 }}
          className="w-64 bg-cyber-panel/80 backdrop-blur border-r border-white/5 hidden md:flex flex-col z-20"
        >
          {sidebar}
        </motion.aside>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col relative h-screen">
        {/* Background Gradients */}
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-cyber-cyan/5 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-cyber-blue/5 rounded-full blur-[150px] pointer-events-none" />

        {/* Header - HUD Style */}
        {header && (
          <header className="h-16 border-b border-white/5 bg-cyber-panel/40 backdrop-blur z-10 flex items-center px-6 sticky top-0">
            {header}
          </header>
        )}

        {/* Dashboard Content Grid */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 z-10 space-y-6 scada-scrollbar">
          {children}
        </main>
      </div>
    </div>
  );
};
