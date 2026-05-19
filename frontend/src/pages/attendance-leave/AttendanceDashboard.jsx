import React from 'react';
import { Calendar as CalendarIcon, Clock, CheckCircle } from 'lucide-react';

const AttendanceDashboard = () => {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>My Attendance Summary</h2>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button style={{ backgroundColor: 'var(--primary)', color: 'white', padding: '0.5rem 1.5rem', borderRadius: 'var(--radius-md)', fontWeight: 500 }}>
            Clock In
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
        <div style={{ padding: '1.5rem', backgroundColor: 'var(--primary-light)', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <Clock color="var(--primary)" size={24} />
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Average Weekly Hours</p>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary)' }}>41.5 hrs</h3>
        </div>
        <div style={{ padding: '1.5rem', backgroundColor: '#ECFDF5', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <CheckCircle color="var(--secondary)" size={24} />
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Days Present (This Month)</p>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--secondary)' }}>18 Days</h3>
        </div>
        <div style={{ padding: '1.5rem', backgroundColor: '#FEF2F2', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <CalendarIcon color="#EF4444" size={24} />
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Leave Balance</p>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#EF4444' }}>12 Days</h3>
        </div>
      </div>

      <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem' }}>Recent Activity</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid var(--border)', color: 'var(--text-muted)' }}>
            <th style={{ padding: '1rem' }}>Date</th>
            <th style={{ padding: '1rem' }}>Check In</th>
            <th style={{ padding: '1rem' }}>Check Out</th>
            <th style={{ padding: '1rem' }}>Status</th>
            <th style={{ padding: '1rem' }}>Total Hours</th>
          </tr>
        </thead>
        <tbody>
          {[1, 2, 3].map((_, i) => {
            const today = new Date();
            today.setDate(today.getDate() - i);
            return (
              <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '1rem', fontWeight: 500 }}>{today.toLocaleDateString()}</td>
                <td style={{ padding: '1rem' }}>09:00 AM</td>
                <td style={{ padding: '1rem' }}>05:30 PM</td>
                <td style={{ padding: '1rem' }}>
                  <span style={{ padding: '0.25rem 0.5rem', backgroundColor: 'var(--secondary)', color: 'white', borderRadius: 'var(--radius-md)', fontSize: '0.75rem', fontWeight: 600 }}>Present</span>
                </td>
                <td style={{ padding: '1rem', fontWeight: 500 }}>8.5 hrs</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default AttendanceDashboard;
