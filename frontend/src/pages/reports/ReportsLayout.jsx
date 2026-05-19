import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { FileBarChart, Users, CalendarDays, LineChart } from 'lucide-react';

const ReportsLayout = () => {
  const links = [
    { name: 'Standard Reports', path: '/reports/standard', icon: <FileBarChart size={18} /> },
    { name: 'Demographics', path: '/reports/demographics', icon: <Users size={18} /> },
    { name: 'Attendance & Leave', path: '/reports/attendance', icon: <CalendarDays size={18} /> },
    { name: 'Custom Analytics', path: '/reports/analytics', icon: <LineChart size={18} /> },
  ];

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.875rem', fontWeight: 700, color: 'var(--text-main)' }}>Reporting & Analytics</h1>
        <p style={{ color: 'var(--text-muted)' }}>Generate standard and custom system reports powered by Eclipse BIRT.</p>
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

export default ReportsLayout;
