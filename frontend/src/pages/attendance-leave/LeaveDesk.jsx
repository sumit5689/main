import React, { useState } from 'react';
import { Check, X, ShieldAlert, Award, FileSpreadsheet } from 'lucide-react';

const LeaveDesk = () => {
  const [activeTab, setActiveTab] = useState('authorizations');

  const [pendingLeaves, setPendingLeaves] = useState([
    { id: 'LV-301', employee: 'Alice Vance', type: 'Annual Leave', days: 5, fromDate: '2025-12-01', toDate: '2025-12-05', reason: 'Family vacation', status: 'PENDING' },
    { id: 'LV-302', employee: 'Robert Chen', type: 'Sick Leave', days: 2, fromDate: '2025-11-20', toDate: '2025-11-21', reason: 'Medical emergency', status: 'PENDING' }
  ]);

  const [pendingCancellations, setPendingCancellations] = useState([
    { id: 'LVC-401', employee: 'John Doe', type: 'Casual Leave', days: 1, fromDate: '2025-11-25', toDate: '2025-11-25', reason: 'Meeting rescheduled', status: 'PENDING' }
  ]);

  const [leaveCredits, setLeaveCredits] = useState([
    { code: 'EMP-9002', name: 'Sarah Connor', annualCredit: 24, sickCredit: 12, casualCredit: 10 },
    { code: 'EMP-9004', name: 'Robert Chen', annualCredit: 24, sickCredit: 12, casualCredit: 10 }
  ]);

  const [creditFormData, setCreditFormData] = useState({
    employeeCode: '',
    leaveType: 'Annual',
    amount: ''
  });

  const handleAction = (id, actionType, isCancellation = false) => {
    if (isCancellation) {
      setPendingCancellations(pendingCancellations.filter(c => c.id !== id));
      alert(`Leave cancellation ${id} has been ${actionType}!`);
    } else {
      setPendingLeaves(pendingLeaves.filter(l => l.id !== id));
      alert(`Leave request ${id} has been ${actionType}!`);
    }
  };

  const handleCreditUpdate = (e) => {
    e.preventDefault();
    setLeaveCredits(leaveCredits.map(c => {
      if (c.code === creditFormData.employeeCode) {
        const key = creditFormData.leaveType === 'Annual' ? 'annualCredit' : creditFormData.leaveType === 'Sick' ? 'sickCredit' : 'casualCredit';
        return { ...c, [key]: c[key] + parseInt(creditFormData.amount) };
      }
      return c;
    }));
    alert(`Successfully credited ${creditFormData.amount} ${creditFormData.leaveType} leaves to ${creditFormData.employeeCode}!`);
    setCreditFormData({ employeeCode: '', leaveType: 'Annual', amount: '' });
  };

  return (
    <div>
      <div style={{ marginBottom: '2rem', display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
        <div style={{ padding: '0.75rem', backgroundColor: '#EFF6FF', color: 'var(--primary)', borderRadius: 'var(--radius-md)' }}>
          <FileSpreadsheet size={24} />
        </div>
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Leave Authorization & Credit Desk</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Authorize leaves, process cancellations, and update credit balances.</p>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid var(--border)', marginBottom: '2rem' }}>
        <button 
          onClick={() => setActiveTab('authorizations')}
          style={{ padding: '0.75rem 1rem', border: 'none', borderBottom: activeTab === 'authorizations' ? '2px solid var(--primary)' : 'none', background: 'none', cursor: 'pointer', fontWeight: 600, color: activeTab === 'authorizations' ? 'var(--primary)' : 'var(--text-muted)' }}
        >
          Leave Authorizations ({pendingLeaves.length})
        </button>
        <button 
          onClick={() => setActiveTab('cancellations')}
          style={{ padding: '0.75rem 1rem', border: 'none', borderBottom: activeTab === 'cancellations' ? '2px solid var(--primary)' : 'none', background: 'none', cursor: 'pointer', fontWeight: 600, color: activeTab === 'cancellations' ? 'var(--primary)' : 'var(--text-muted)' }}
        >
          Cancellation Requests ({pendingCancellations.length})
        </button>
        <button 
          onClick={() => setActiveTab('credits')}
          style={{ padding: '0.75rem 1rem', border: 'none', borderBottom: activeTab === 'credits' ? '2px solid var(--primary)' : 'none', background: 'none', cursor: 'pointer', fontWeight: 600, color: activeTab === 'credits' ? 'var(--primary)' : 'var(--text-muted)' }}
        >
          Leave Credit Desk
        </button>
      </div>

      {/* Tab Contents */}
      {activeTab === 'authorizations' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {pendingLeaves.map(leave => (
            <div key={leave.id} style={{ border: '1px solid var(--border)', padding: '1.5rem', borderRadius: 'var(--radius-md)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'white' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.25rem' }}>
                  <h4 style={{ fontSize: '1.125rem', fontWeight: 600 }}>{leave.employee}</h4>
                  <span style={{ fontSize: '0.75rem', backgroundColor: '#EFF6FF', color: 'var(--primary)', padding: '0.2rem 0.5rem', borderRadius: '999px', fontWeight: 600 }}>
                    {leave.type}
                  </span>
                </div>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
                  <span>Duration: <strong>{leave.days} Days</strong> ({leave.fromDate} to {leave.toDate})</span>
                </div>
                <p style={{ fontSize: '0.875rem', margin: 0 }}><strong>Reason:</strong> "{leave.reason}"</p>
              </div>

              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button 
                  onClick={() => handleAction(leave.id, 'APPROVED')}
                  style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', padding: '0.5rem 1rem', backgroundColor: '#10B981', color: 'white', borderRadius: 'var(--radius-md)', border: 'none', cursor: 'pointer', fontWeight: 600 }}
                >
                  <Check size={16} /> Approve
                </button>
                <button 
                  onClick={() => handleAction(leave.id, 'REJECTED')}
                  style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', padding: '0.5rem 1rem', backgroundColor: '#EF4444', color: 'white', borderRadius: 'var(--radius-md)', border: 'none', cursor: 'pointer', fontWeight: 600 }}
                >
                  <X size={16} /> Deny
                </button>
              </div>
            </div>
          ))}
          {pendingLeaves.length === 0 && (
            <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>No pending leave applications.</div>
          )}
        </div>
      )}

      {activeTab === 'cancellations' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {pendingCancellations.map(cancel => (
            <div key={cancel.id} style={{ border: '1px solid var(--border)', padding: '1.5rem', borderRadius: 'var(--radius-md)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'white' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.25rem' }}>
                  <h4 style={{ fontSize: '1.125rem', fontWeight: 600 }}>{cancel.employee}</h4>
                  <span style={{ fontSize: '0.75rem', backgroundColor: '#FEE2E2', color: '#991B1B', padding: '0.2rem 0.5rem', borderRadius: '999px', fontWeight: 600 }}>
                    Cancel: {cancel.type}
                  </span>
                </div>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                  <span>Original: {cancel.days} Days ({cancel.fromDate})</span>
                  <span style={{ margin: '0 0.5rem' }}>|</span>
                  <span>Reason: "{cancel.reason}"</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button 
                  onClick={() => handleAction(cancel.id, 'APPROVED', true)}
                  style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', padding: '0.5rem 1rem', backgroundColor: '#10B981', color: 'white', borderRadius: 'var(--radius-md)', border: 'none', cursor: 'pointer', fontWeight: 600 }}
                >
                  <Check size={16} /> Approve Cancel
                </button>
              </div>
            </div>
          ))}
          {pendingCancellations.length === 0 && (
            <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>No pending cancellation requests.</div>
          )}
        </div>
      )}

      {activeTab === 'credits' && (
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
          {/* Table */}
          <div>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '1rem' }}>Employee Leave Credit Balances</h3>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--border)' }}>
                  <th style={{ padding: '0.75rem' }}>Code</th>
                  <th style={{ padding: '0.75rem' }}>Name</th>
                  <th style={{ padding: '0.75rem' }}>Annual Credit</th>
                  <th style={{ padding: '0.75rem' }}>Sick Credit</th>
                  <th style={{ padding: '0.75rem' }}>Casual Credit</th>
                </tr>
              </thead>
              <tbody>
                {leaveCredits.map(c => (
                  <tr key={c.code} style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '0.75rem', fontWeight: 600 }}>{c.code}</td>
                    <td style={{ padding: '0.75rem' }}>{c.name}</td>
                    <td style={{ padding: '0.75rem', fontWeight: 600 }}>{c.annualCredit} Days</td>
                    <td style={{ padding: '0.75rem', fontWeight: 600 }}>{c.sickCredit} Days</td>
                    <td style={{ padding: '0.75rem', fontWeight: 600 }}>{c.casualCredit} Days</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Issue Credit Form */}
          <div className="card" style={{ height: 'fit-content' }}>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '1rem' }}>Grant Leave Credit</h3>
            <form onSubmit={handleCreditUpdate} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: 600 }}>Employee Code</label>
                <input 
                  type="text" 
                  value={creditFormData.employeeCode} 
                  onChange={e => setCreditFormData({ ...creditFormData, employeeCode: e.target.value })} 
                  placeholder="e.g. EMP-9002" 
                  required 
                  style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)' }} 
                />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: 600 }}>Leave Category</label>
                <select 
                  value={creditFormData.leaveType} 
                  onChange={e => setCreditFormData({ ...creditFormData, leaveType: e.target.value })} 
                  style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)' }}
                >
                  <option value="Annual">Annual Leave</option>
                  <option value="Sick">Sick Leave</option>
                  <option value="Casual">Casual Leave</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: 600 }}>Amount of Days</label>
                <input 
                  type="number" 
                  value={creditFormData.amount} 
                  onChange={e => setCreditFormData({ ...creditFormData, amount: e.target.value })} 
                  placeholder="e.g. 5" 
                  required 
                  style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)' }} 
                />
              </div>

              <button type="submit" style={{ padding: '0.5rem 1rem', backgroundColor: 'var(--primary)', color: 'white', border: 'none', borderRadius: 'var(--radius-md)', fontWeight: 600, cursor: 'pointer', marginTop: '0.5rem' }}>
                Update Balance Credit
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default LeaveDesk;
