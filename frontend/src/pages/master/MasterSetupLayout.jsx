import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { Network, ShieldCheck, Cog, Calendar } from 'lucide-react';

const MasterSetupLayout = () => {
  const masterLinks = [
    { name: 'Role Management', path: '/master/roles', icon: <ShieldCheck size={18} /> },
    { name: 'Organogram', path: '/master/organogram', icon: <Network size={18} /> },
    { name: 'Processes', path: '/master/processes', icon: <Cog size={18} /> },
    { name: 'Leave Masters', path: '/master/leave', icon: <Calendar size={18} /> },
    { name: 'Duty & Disciplinary', path: '/master/duty-disciplinary', icon: <ShieldCheck size={18} /> },
    { name: 'Global & Core Masters', path: '/master/global', icon: <Cog size={18} /> },
  ];

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.875rem', fontWeight: 700, color: 'var(--text-main)' }}>Master Setup</h1>
        <p style={{ color: 'var(--text-muted)' }}>Configure foundational system data and global settings.</p>
      </div>

      <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
        {/* Sub-navigation for Masters */}
        <div className="card" style={{ width: '250px', padding: '1rem' }}>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {masterLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) => 
                  `nav-item ${isActive ? 'active' : ''}`
                }
                style={{ padding: '0.75rem', margin: 0, textDecoration: 'none' }}
              >
                {link.icon}
                <span>{link.name}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Master Content Area */}
        <div className="card" style={{ flex: 1, minHeight: '500px' }}>
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default MasterSetupLayout;
