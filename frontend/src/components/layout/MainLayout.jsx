import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import { 
  LayoutDashboard, 
  Users, 
  ArrowRightLeft, 
  TrendingUp, 
  CalendarClock, 
  Settings,
  Bell,
  Search
} from 'lucide-react';

const MainLayout = () => {
  const location = useLocation();
  const { user, logout } = useAuth();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard /> },
    { name: 'Personal Records', path: '/personal-records', icon: <Users /> },
    { name: 'Transfers', path: '/transfers', icon: <ArrowRightLeft /> },
    { name: 'Promotions', path: '/promotions', icon: <TrendingUp /> },
    { name: 'Attendance & Leave', path: '/attendance', icon: <CalendarClock /> },
    { name: 'Master Setup', path: '/master', icon: <Settings /> },
  ];

  return (
    <div className="layout-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          HRMS Platform
        </div>
        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <Link 
              key={item.name} 
              to={item.path} 
              className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
            >
              {item.icon}
              <span>{item.name}</span>
            </Link>
          ))}
        </nav>
      </aside>

      {/* Main Content Area */}
      <div className="main-wrapper">
        <header className="top-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-muted)' }}>
             <Search size={20} />
             <span style={{ fontSize: '0.875rem' }}>Search employees, modules...</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', color: 'var(--text-muted)' }}>
            <Bell size={20} />
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-main)' }}>
                  {user?.name || 'HRMS User'}
                </div>
                <div style={{ fontSize: '0.75rem' }}>
                  {user?.email || 'Authenticated session'}
                </div>
              </div>
              <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', overflow: 'hidden' }}>
                {user?.picture ? (
                  <img src={user.picture} alt={user.name || 'User'} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  (user?.name || 'U').charAt(0)
                )}
              </div>
              <button className="logout-button" onClick={logout}>
                Logout
              </button>
            </div>
          </div>
        </header>
        
        <main className="content-area">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
