import React from 'react';
import { Navbar } from '../components/layout/Navbar';
import { Sidebar } from '../components/layout/Sidebar';
import { useAppContext } from '../context/AppContext';

export function Settings() {
  const { role } = useAppContext();

  return (
    <div className={`nexus-app-container theme-dark ${role === 'engineer' ? 'engineer-mode' : ''}`}>
      <Sidebar />
      <div className="nexus-main-content">
        <Navbar />
        <div style={{ padding: '2rem', color: 'var(--text-primary)' }}>
          <h1>System Settings</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '1rem' }}>
            Configure application preferences, roles, and SCADA connection parameters.
          </p>
          <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '600px' }}>
            {['General', 'Notifications', 'Security', 'Advanced'].map(section => (
              <div key={section} style={{ padding: '1rem', backgroundColor: 'var(--bg-card)', border: '1px solid var(--bg-card-border)', borderRadius: '8px' }}>
                <h3 style={{ marginBottom: '0.5rem' }}>{section}</h3>
                <p style={{ color: 'var(--text-muted)' }}>Configure {section.toLowerCase()} settings here.</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
