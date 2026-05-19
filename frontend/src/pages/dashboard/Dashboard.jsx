import React from 'react';
import { Users, FileText, CheckCircle, Clock } from 'lucide-react';

const Dashboard = () => {
  const stats = [
    { title: 'Total Employees', value: '1,248', icon: <Users size={24} color="var(--primary)" />, trend: '+12% from last month' },
    { title: 'Pending Transfers', value: '24', icon: <ArrowRightLeft size={24} color="#F59E0B" />, trend: 'Needs attention' },
    { title: 'Leave Requests', value: '45', icon: <Clock size={24} color="#3B82F6" />, trend: '15 pending approval' },
    { title: 'Appraisals Completed', value: '89%', icon: <CheckCircle size={24} color="var(--secondary)" />, trend: '+4% this cycle' },
  ];

  return (
    <div>
      <h1 style={{ fontSize: '1.875rem', fontWeight: 700, marginBottom: '0.5rem' }}>Welcome back, Admin</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Here's what's happening in your HR system today.</p>

      <div className="dashboard-grid">
        {stats.map((stat, idx) => (
          <div key={idx} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ padding: '0.75rem', backgroundColor: 'var(--primary-light)', borderRadius: 'var(--radius-md)' }}>
                {stat.icon}
              </div>
            </div>
            <div>
              <h3 style={{ fontSize: '2rem', fontWeight: 700, margin: '0.5rem 0' }}>{stat.value}</h3>
              <p style={{ color: 'var(--text-muted)', fontWeight: 500 }}>{stat.title}</p>
              <p style={{ fontSize: '0.875rem', color: stat.trend.includes('+') ? 'var(--secondary)' : 'var(--text-muted)', marginTop: '0.5rem' }}>
                {stat.trend}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Add ArrowRightLeft to imports
import { ArrowRightLeft } from 'lucide-react';

export default Dashboard;
