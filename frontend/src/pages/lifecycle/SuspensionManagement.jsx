import React, { useState } from 'react';
import { ShieldAlert, RefreshCw, XCircle } from 'lucide-react';

const SuspensionManagement = () => {
  const [suspensions] = useState([
    { id: 1, empName: 'John Doe', empCode: 'EMP-001', date: '2023-11-01', reason: 'Policy Violation', status: 'ACTIVE' },
    { id: 2, empName: 'Jane Smith', empCode: 'EMP-024', date: '2023-09-15', reason: 'Misconduct pending investigation', status: 'REVOKED', revocationDate: '2023-10-15' },
  ]);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Disciplinary & Suspensions</h2>
        <button style={{ backgroundColor: '#EF4444', color: 'white', padding: '0.5rem 1rem', borderRadius: 'var(--radius-md)', fontWeight: 500, display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <ShieldAlert size={18} /> File New Action
        </button>
      </div>

      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid var(--border)', color: 'var(--text-muted)' }}>
            <th style={{ padding: '1rem' }}>Employee</th>
            <th style={{ padding: '1rem' }}>Date Issued</th>
            <th style={{ padding: '1rem' }}>Reason</th>
            <th style={{ padding: '1rem' }}>Status</th>
            <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {suspensions.map(susp => (
            <tr key={susp.id} style={{ borderBottom: '1px solid var(--border)' }}>
              <td style={{ padding: '1rem' }}>
                <div style={{ fontWeight: 600 }}>{susp.empName}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{susp.empCode}</div>
              </td>
              <td style={{ padding: '1rem', fontWeight: 500 }}>{susp.date}</td>
              <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>{susp.reason}</td>
              <td style={{ padding: '1rem' }}>
                <span style={{ 
                  padding: '0.25rem 0.5rem', 
                  backgroundColor: susp.status === 'ACTIVE' ? '#EF4444' : 'var(--border)', 
                  color: susp.status === 'ACTIVE' ? 'white' : 'var(--text-muted)',
                  borderRadius: 'var(--radius-md)', 
                  fontSize: '0.75rem', 
                  fontWeight: 600 
                }}>
                  {susp.status}
                </span>
                {susp.status === 'REVOKED' && <div style={{ fontSize: '0.75rem', marginTop: '0.25rem', color: 'var(--text-muted)' }}>On {susp.revocationDate}</div>}
              </td>
              <td style={{ padding: '1rem', textAlign: 'right' }}>
                {susp.status === 'ACTIVE' ? (
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                    <button title="Extend Suspension" style={{ color: '#F59E0B' }}><RefreshCw size={18} /></button>
                    <button title="Revoke Suspension" style={{ color: 'var(--secondary)' }}><XCircle size={18} /></button>
                  </div>
                ) : (
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Closed</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SuspensionManagement;
