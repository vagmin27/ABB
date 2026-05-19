import React from 'react';
import { Navbar } from '../components/layout/Navbar';
import { Sidebar } from '../components/layout/Sidebar';
import { useAppContext } from '../context/AppContext';

export function Analytics() {
  const { role } = useAppContext();

  return (
    <div className={`nexus-app-container theme-dark ${role === 'engineer' ? 'engineer-mode' : ''}`}>
      <Sidebar />
      <div className="nexus-main-content">
        <Navbar />
        <div style={{ padding: '2rem', color: 'var(--text-primary)' }}>
          <h1>System Analytics</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '1rem' }}>
            Comprehensive analytics and historical data visualization will be displayed here.
          </p>
          <div style={{ 
            marginTop: '2rem', 
            height: '400px', 
            border: '1px dashed var(--bg-card-border)', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            borderRadius: '8px',
            backgroundColor: 'var(--bg-card)'
          }}>
            <span style={{ color: 'var(--text-muted)' }}>[Placeholder for complex reporting charts]</span>
          </div>
        </div>
      </div>
    </div>
  );
}
