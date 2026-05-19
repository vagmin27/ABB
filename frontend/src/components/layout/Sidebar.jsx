import React from 'react';
import { Settings, LogOut, Info, Menu } from 'lucide-react';
import '../../styles/components/layout.css';
import { useAppContext } from '../../context/AppContext';

export function Sidebar() {
  const { role } = useAppContext();

  return (
    <aside className="nexus-sidebar">
      <div className="sidebar-header">
        <div className="logo-orb"></div>
      </div>
      <nav className="sidebar-nav">
        <button className="nav-item active" title="Dashboard">
          <Menu size={20} />
        </button>
        {role === 'engineer' && (
          <button className="nav-item" title="Settings">
            <Settings size={20} />
          </button>
        )}
        <button className="nav-item" title="Info">
          <Info size={20} />
        </button>
      </nav>
      <div className="sidebar-footer">
        <button className="nav-item" title="Logout">
          <LogOut size={20} />
        </button>
      </div>
    </aside>
  );
}
