import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { Send, CheckSquare, FileStack } from 'lucide-react';

const TransfersLayout = () => {
  const links = [
    { name: 'Apply for Transfer', path: '/transfers/apply', icon: <Send size={18} /> },
    { name: 'HOD Approvals', path: '/transfers/approvals', icon: <CheckSquare size={18} /> },
    { name: 'Transfer Orders', path: '/transfers/orders', icon: <FileStack size={18} /> },
  ];

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.875rem', fontWeight: 700, color: 'var(--text-main)' }}>Transfers Module</h1>
        <p style={{ color: 'var(--text-muted)' }}>Manage employee transfer requests, approvals, and order generation.</p>
      </div>

      <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
        <div className="card" style={{ width: '250px', padding: '1rem' }}>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {links.map((link) => (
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

        <div className="card" style={{ flex: 1, minHeight: '500px' }}>
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default TransfersLayout;
