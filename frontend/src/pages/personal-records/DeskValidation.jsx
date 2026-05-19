import React, { useState } from 'react';
import { ShieldAlert, Check, X, FileText } from 'lucide-react';

const DeskValidation = () => {
  const [pendingValidations, setPendingValidations] = useState([
    { id: 'VAL-801', employee: 'John Doe', field: 'Personal Details', changeType: 'New Registration', date: '2025-11-19', status: 'PENDING' },
    { id: 'VAL-802', employee: 'Jane Miller', field: 'Base Salary Update', changeType: 'Increment Action', date: '2025-11-18', status: 'PENDING' }
  ]);

  const handleAction = (id, status) => {
    setPendingValidations(pendingValidations.filter(v => v.id !== id));
    alert(`Desk validation request ${id} has been ${status}!`);
  };

  return (
    <div>
      <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{ padding: '0.75rem', backgroundColor: '#FEF3C7', color: '#D97706', borderRadius: 'var(--radius-md)' }}>
          <ShieldAlert size={24} />
        </div>
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Desk Validation</h2>
          <p style={{ color: 'var(--text-muted)' }}>Audit and authorize master profile updates or new registrations.</p>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {pendingValidations.map(val => (
          <div key={val.id} style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'white' }}>
            
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              <div style={{ padding: '1rem', backgroundColor: '#EFF6FF', color: 'var(--primary)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FileText size={24} />
              </div>
              
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.25rem' }}>
                  <h3 style={{ fontSize: '1.125rem', fontWeight: 600 }}>{val.employee}</h3>
                  <span style={{ fontSize: '0.75rem', backgroundColor: '#FEF3C7', color: '#92400E', padding: '0.25rem 0.5rem', borderRadius: '999px', fontWeight: 600 }}>
                    {val.status}
                  </span>
                </div>
                
                <div style={{ display: 'flex', gap: '2rem', fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                  <span><strong>Ticket ID:</strong> {val.id}</span>
                  <span><strong>Date Requested:</strong> {val.date}</span>
                </div>
                
                <div style={{ fontSize: '0.875rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Change Target: </span>
                  <span style={{ fontWeight: 600, color: 'var(--primary)' }}>{val.field}</span>
                  <span style={{ margin: '0 0.5rem', color: 'var(--text-muted)' }}>|</span>
                  <span style={{ fontWeight: 500, color: 'var(--secondary)' }}>{val.changeType}</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button onClick={() => handleAction(val.id, 'APPROVED')} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', backgroundColor: '#10B981', color: 'white', borderRadius: 'var(--radius-md)', fontWeight: 500, border: 'none', cursor: 'pointer' }}>
                <Check size={16} /> Validate
              </button>
              <button onClick={() => handleAction(val.id, 'REJECTED')} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', backgroundColor: '#EF4444', color: 'white', borderRadius: 'var(--radius-md)', fontWeight: 500, border: 'none', cursor: 'pointer' }}>
                <X size={16} /> Decline
              </button>
            </div>

          </div>
        ))}
        
        {pendingValidations.length === 0 && (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)', border: '1px dashed var(--border)', borderRadius: 'var(--radius-md)' }}>
            No desk validation requests pending.
          </div>
        )}
      </div>
    </div>
  );
};

export default DeskValidation;
