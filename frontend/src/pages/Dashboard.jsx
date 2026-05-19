import React, { useState, useEffect } from 'react';
import { Navbar } from '../components/layout/Navbar';
import { Sidebar } from '../components/layout/Sidebar';
import { useTelemetry } from '../context/TelemetryContext';
import { useAuth } from '../context/AuthContext';
import { useAppContext } from '../context/AppContext';
import { useVoiceCopilot } from '../hooks/useVoiceCopilot';
import axios from 'axios';
import { Mic, MicOff, Plus, Trash2, Activity, Thermometer, Wind } from 'lucide-react';

import { ScadaLayout } from '../layouts/ScadaLayout';
import { TelemetryCard } from '../components/widgets/TelemetryCard';
import { LiveGraph } from '../components/widgets/LiveGraph';
import { AlertHeatmap } from '../components/widgets/AlertHeatmap';
import { OverrideControls } from '../components/controls/OverrideControls';
import { HybridStatusWidget } from '../components/widgets/HybridStatusWidget';
import { CloudEdgeSyncWidget } from '../components/widgets/CloudEdgeSyncWidget';
import { ExplainableAIPanel } from '../components/widgets/ExplainableAIPanel';
import { GlassPanel } from '../components/ui/GlassPanel';

export function Dashboard() {
  const { role } = useAppContext();
  const { user } = useAuth();
  
  const { 
    telemetry, 
    history,
    sendCommand,
    addVirtualMachine,
    clearAllVirtualMachines,
    virtualAssets,
    BACKEND_URL
  } = useTelemetry();

  const { isListening, transcript, startListening, stopListening } = useVoiceCopilot();
  const [syncStatus, setSyncStatus] = useState({ isOnline: true, bufferedCount: 0, latency: 45 });
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    const fetchHealth = async () => {
      try {
        const res = await axios.get(`${BACKEND_URL}/api/system/health`);
        setSyncStatus(prev => ({
          ...prev,
          ...res.data.sync,
          latency: Math.floor(Math.random() * 20) + 30 // Mock latency for effect
        }));
      } catch (err) {
        setSyncStatus(prev => ({ ...prev, isOnline: false }));
      }
    };
    fetchHealth();
    const interval = setInterval(fetchHealth, 5000);
    return () => clearInterval(interval);
  }, [BACKEND_URL]);

  const activeMode = telemetry.length > 0 ? telemetry[0].mode || 'AI' : 'AI';
  const effectiveRole = user?.role?.toLowerCase() || role;

  // Derive some metrics for the dashboard from telemetry
  const tempMachine = telemetry.find(m => m.type === 'Pump' || m.id?.includes('Pump')) || telemetry[0];
  const pressureMachine = telemetry.find(m => m.type === 'Valve' || m.id?.includes('Valve')) || telemetry[1] || telemetry[0];
  const vibrationMachine = telemetry.find(m => m.type === 'Motor' || m.id?.includes('Motor')) || telemetry[2] || telemetry[0];

  const handleCommand = async (action) => {
    setIsProcessing(true);
    await sendCommand('global', action);
    setTimeout(() => setIsProcessing(false), 2000);
  };

  return (
    <ScadaLayout 
      sidebar={<Sidebar />} 
      header={
        <div className="flex w-full justify-between items-center">
          <Navbar />
          {/* Voice Copilot Widget */}
          <div className="flex items-center gap-4 ml-auto">
            {isListening && (
              <span className="text-cyber-cyan text-xs font-mono animate-pulse">
                {transcript || 'Listening...'}
              </span>
            )}
            <button 
              onClick={isListening ? stopListening : startListening}
              className={`p-2 rounded-full border transition-all ${
                isListening 
                  ? 'border-cyber-cyan bg-cyber-cyan/20 text-cyber-cyan shadow-neon-cyan' 
                  : 'border-white/10 text-gray-400 hover:text-white'
              }`}
            >
              {isListening ? <Mic size={20} /> : <MicOff size={20} />}
            </button>
          </div>
        </div>
      }
    >
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 items-start auto-rows-max">
        
        {/* Left Column - Real-time telemetry & analysis */}
        <div className="col-span-1 xl:col-span-3 flex flex-col gap-6">
          {/* Telemetry Cards Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <TelemetryCard 
              title="Core Temperature"
              value={tempMachine?.temperature}
              unit="°C"
              status={tempMachine?.status}
              trend={2.4}
              data={history[tempMachine?.id]?.slice(-20).map(h => ({ timestamp: h.timestamp, value: h.temperature })) || []}
              icon={Thermometer}
            />
            <TelemetryCard 
              title="System Pressure"
              value={pressureMachine?.pressure}
              unit="PSI"
              status={pressureMachine?.status}
              trend={-1.2}
              data={history[pressureMachine?.id]?.slice(-20).map(h => ({ timestamp: h.timestamp, value: h.pressure })) || []}
              icon={Activity}
            />
            <TelemetryCard 
              title="Motor Vibration"
              value={vibrationMachine?.vibration}
              unit="mm/s"
              status={vibrationMachine?.status}
              trend={0.5}
              data={history[vibrationMachine?.id]?.slice(-20).map(h => ({ timestamp: h.timestamp, value: h.vibration })) || []}
              icon={Wind}
            />
          </div>

          {/* Main Graph Area */}
          <div className="w-full min-h-[350px] flex">
            <LiveGraph 
              title="Aggregate System Telemetry"
              data={history[tempMachine?.id]?.slice(-50) || []}
              dataKey="temperature"
              color="#00E5FF"
            />
          </div>

          {/* Bottom Row: AI Analysis & Alerts */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="col-span-1 md:col-span-2 flex flex-col">
               <ExplainableAIPanel 
                 confidence={96.4}
                 failureProb={tempMachine?.anomalyScore ? tempMachine.anomalyScore * 100 : 2.1}
                 rootCause={tempMachine?.status === 'critical' ? 'High vibration detected in Pump-1' : 'None'}
                 anomalies={[]}
               />
            </div>
            <div className="col-span-1 flex flex-col">
              <AlertHeatmap 
                 alerts={telemetry.filter(m => m.status !== 'online').map(m => ({
                   id: m.id,
                   severity: m.status,
                   type: m.type,
                   message: `${m.type} ${m.id} reporting ${m.status} status`,
                   timestamp: Date.now()
                 }))}
                 maxDisplay={4}
              />
            </div>
          </div>
        </div>

        {/* Right Column - Controls & Status */}
        <div className="col-span-1 flex flex-col gap-6">
          <HybridStatusWidget mode={activeMode} />
          
          <CloudEdgeSyncWidget 
            isSyncing={syncStatus.isOnline}
            latency={syncStatus.latency}
            queueSize={syncStatus.bufferedCount}
            status={syncStatus.isOnline ? 'online' : 'offline'}
          />

          <OverrideControls 
            onShutdown={() => handleCommand('shutdown')}
            onRestart={() => handleCommand('restart')}
            onEmergencyStop={() => handleCommand('emergency_stop')}
            isProcessing={isProcessing}
          />

          {/* Simulation Controls (Engineer Mode) */}
          {effectiveRole === 'engineer' && (
            <GlassPanel hoverGlow="none" className="flex-1">
              <h3 className="text-gray-300 font-medium text-xs tracking-wider uppercase mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyber-amber animate-pulse"></span>
                Simulation Engine
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <button className="bg-cyber-panel/40 border border-white/5 hover:border-cyber-cyan/50 hover:bg-cyber-cyan/10 hover:shadow-[0_0_15px_rgba(0,229,255,0.2)] transition-all p-3 text-xs rounded-lg text-cyber-cyan flex items-center justify-center gap-2" onClick={() => addVirtualMachine('Pump')}><Plus className="w-4 h-4"/> Pump</button>
                <button className="bg-cyber-panel/40 border border-white/5 hover:border-cyber-cyan/50 hover:bg-cyber-cyan/10 hover:shadow-[0_0_15px_rgba(0,229,255,0.2)] transition-all p-3 text-xs rounded-lg text-cyber-cyan flex items-center justify-center gap-2" onClick={() => addVirtualMachine('Valve')}><Plus className="w-4 h-4"/> Valve</button>
                <button className="bg-cyber-panel/40 border border-white/5 hover:border-cyber-cyan/50 hover:bg-cyber-cyan/10 hover:shadow-[0_0_15px_rgba(0,229,255,0.2)] transition-all p-3 text-xs rounded-lg text-cyber-cyan col-span-2 flex items-center justify-center gap-2" onClick={() => addVirtualMachine('Motor')}><Plus className="w-4 h-4"/> Motor</button>
                <button className="bg-cyber-red/10 border border-cyber-red/30 hover:bg-cyber-red/20 hover:border-cyber-red hover:shadow-[0_0_15px_rgba(255,23,68,0.3)] transition-all text-cyber-red p-3 text-xs rounded-lg col-span-2 disabled:opacity-30 disabled:hover:shadow-none disabled:hover:border-cyber-red/30 disabled:hover:bg-cyber-red/10 disabled:cursor-not-allowed flex items-center justify-center gap-2" onClick={clearAllVirtualMachines} disabled={virtualAssets.length === 0}>
                  <Trash2 className="w-4 h-4"/> Clear All Virtual Assets
                </button>
              </div>
            </GlassPanel>
          )}
        </div>
      </div>
    </ScadaLayout>
  );
}
