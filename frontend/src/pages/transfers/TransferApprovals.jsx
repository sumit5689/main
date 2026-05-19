import React, { useState } from 'react';
import { Check, X, FileText } from 'lucide-react';

const TransferApprovals = () => {
  const [requests, setRequests] = useState([
    { id: 'TRF-101', employee: 'Alice Johnson', current: 'Sales', target: 'Marketing', reason: 'Career Growth', date: '2025-11-20', status: 'PENDING' },
    { id: 'TRF-102', employee: 'Bob Smith', current: 'Engineering', target: 'IT Support', reason: 'Health Reasons', date: '2025-11-18', status: 'PENDING' },
  ]);

  const handleAction = (id, action) => {
    setRequests(requests.filter(req => req.id !== id));
    alert(`Transfer request ${id} has been ${action}.`);
  };

  return (
    <div>
      <div style={{ marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Transfer Approvals (HOD Desk)</h2>
        <p style={{ color: 'var(--text-muted)' }}>Review and authorize pending employee transfer requests.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {requests.map(req => (
          <div key={req.id} style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--background)' }}>
            
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              <div style={{ padding: '1rem', backgroundColor: '#EFF6FF', color: 'var(--primary)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FileText size={24} />
              </div>
              
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.25rem' }}>
                  <h3 style={{ fontSize: '1.125rem', fontWeight: 600 }}>{req.employee}</h3>
                  <span style={{ fontSize: '0.75rem', backgroundColor: '#FEF3C7', color: '#92400E', padding: '0.25rem 0.5rem', borderRadius: '999px', fontWeight: 600 }}>
                    {req.status}
                  </span>
                </div>
                
                <div style={{ display: 'flex', gap: '2rem', fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                  <span><strong>ID:</strong> {req.id}</span>
                  <span><strong>Requested Date:</strong> {req.date}</span>
                </div>
                
                <div style={{ fontSize: '0.875rem' }}>
                  <span style={{ color: '#EF4444', fontWeight: 500 }}>{req.current}</span>
                  <span style={{ margin: '0 0.5rem', color: 'var(--text-muted)' }}>➔</span>
                  <span style={{ color: '#10B981', fontWeight: 500 }}>{req.target}</span>
                </div>
                
                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '0.5rem', fontStyle: 'italic' }}>
                  "{req.reason}"
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <button onClick={() => handleAction(req.id, 'APPROVED')} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', backgroundColor: '#10B981', color: 'white', borderRadius: 'var(--radius-md)', fontWeight: 500 }}>
                <Check size={16} /> Approve
              </button>
              <button onClick={() => handleAction(req.id, 'REJECTED')} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', backgroundColor: '#EF4444', color: 'white', borderRadius: 'var(--radius-md)', fontWeight: 500 }}>
                <X size={16} /> Reject
              </button>
            </div>

          </div>
        ))}
        
        {requests.length === 0 && (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)', border: '1px dashed var(--border)', borderRadius: 'var(--radius-md)' }}>
            No pending transfer requests at this time.
          </div>
        )}
      </div>
    </div>
  );
};

export default TransferApprovals;
