import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { CalendarClock, CalendarRange, Clock, ShieldCheck } from 'lucide-react';

const AttendanceLeaveLayout = () => {
  const links = [
    { name: 'My Attendance', path: '/attendance/my-attendance', icon: <Clock size={18} /> },
    { name: 'Leave Application', path: '/attendance/apply-leave', icon: <CalendarRange size={18} /> },
    { name: 'Leave Authorization Desk', path: '/attendance/authorizations', icon: <ShieldCheck size={18} /> },
    { name: 'Attendance Records', path: '/attendance/records', icon: <CalendarClock size={18} /> },
  ];

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.875rem', fontWeight: 700, color: 'var(--text-main)' }}>Attendance & Leave</h1>
        <p style={{ color: 'var(--text-muted)' }}>Manage time tracking, time off requests, and authorizations.</p>
      </div>

      <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
        {/* Sub-navigation */}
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

        {/* Content Area */}
        <div className="card" style={{ flex: 1, minHeight: '500px' }}>
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AttendanceLeaveLayout;
