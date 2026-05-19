import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { UserPlus, Briefcase, FileCheck, ClipboardList } from 'lucide-react';

const PersonalRecordsLayout = () => {
  const prLinks = [
    { name: 'Employee Desk', path: '/personal-records/employee-desk', icon: <Briefcase size={18} /> },
    { name: 'HR Desk (Directory)', path: '/personal-records/hr-desk', icon: <Briefcase size={18} /> },
    { name: 'Employee Registration', path: '/personal-records/register', icon: <UserPlus size={18} /> },
    { name: 'Desk Validation', path: '/personal-records/validation', icon: <FileCheck size={18} /> },
    { name: 'Status Change', path: '/personal-records/status', icon: <ClipboardList size={18} /> },
  ];

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.875rem', fontWeight: 700, color: 'var(--text-main)' }}>Personal Records</h1>
        <p style={{ color: 'var(--text-muted)' }}>Manage employee profiles, registrations, and desk validations.</p>
      </div>

      <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
        {/* Sub-navigation for PR */}
        <div className="card" style={{ width: '250px', padding: '1rem' }}>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {prLinks.map((link) => (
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

        {/* PR Content Area */}
        <div className="card" style={{ flex: 1, minHeight: '500px' }}>
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default PersonalRecordsLayout;
