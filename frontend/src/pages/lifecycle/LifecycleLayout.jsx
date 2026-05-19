import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { TrendingUp, AlertTriangle, ArrowUpCircle } from 'lucide-react';

const LifecycleLayout = () => {
  const links = [
    { name: 'Performance Appraisals', path: '/promotions/appraisals', icon: <TrendingUp size={18} /> },
    { name: 'Suspensions', path: '/promotions/suspensions', icon: <AlertTriangle size={18} /> },
    { name: 'Salary Increments', path: '/promotions/increments', icon: <ArrowUpCircle size={18} /> },
    { name: 'Promotion Orders', path: '/promotions/orders', icon: <ArrowUpCircle size={18} /> },
  ];

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.875rem', fontWeight: 700, color: 'var(--text-main)' }}>Lifecycle & Performance</h1>
        <p style={{ color: 'var(--text-muted)' }}>Manage employee reviews, disciplinary actions, and salary increments.</p>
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

export default LifecycleLayout;
