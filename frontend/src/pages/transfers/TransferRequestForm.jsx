import React, { useState } from 'react';
import { Send } from 'lucide-react';

const TransferRequestForm = () => {
  const [formData, setFormData] = useState({
    targetDepartment: '',
    targetLocation: '',
    reason: '',
    requestedDate: ''
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Transfer Request Submitted to HOD!');
    setFormData({ targetDepartment: '', targetLocation: '', reason: '', requestedDate: '' });
  };

  return (
    <div style={{ maxWidth: '600px' }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Apply for Transfer</h2>
        <p style={{ color: 'var(--text-muted)' }}>Submit a formal request to change your department or location.</p>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, fontSize: '0.875rem' }}>Target Department</label>
            <select name="targetDepartment" value={formData.targetDepartment} onChange={handleChange} required style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
              <option value="">Select...</option>
              <option value="IT">Information Technology</option>
              <option value="HR">Human Resources</option>
              <option value="FIN">Finance</option>
              <option value="OPS">Operations</option>
            </select>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, fontSize: '0.875rem' }}>Target Location</label>
            <select name="targetLocation" value={formData.targetLocation} onChange={handleChange} required style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
              <option value="">Select...</option>
              <option value="NY">New York HQ</option>
              <option value="LDN">London Office</option>
              <option value="SF">San Francisco Branch</option>
            </select>
          </div>
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, fontSize: '0.875rem' }}>Preferred Transfer Date</label>
          <input type="date" name="requestedDate" value={formData.requestedDate} onChange={handleChange} required style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }} />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, fontSize: '0.875rem' }}>Reason for Transfer</label>
          <textarea 
            name="reason" 
            value={formData.reason} 
            onChange={handleChange} 
            required 
            rows={4}
            placeholder="Please explain why you are requesting this transfer..."
            style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', resize: 'vertical' }} 
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
          <button type="submit" style={{ 
            backgroundColor: 'var(--primary)', 
            color: 'white', 
            padding: '0.75rem 2rem', 
            borderRadius: 'var(--radius-md)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontWeight: 600
          }}>
            <Send size={18} />
            Submit Request
          </button>
        </div>
      </form>
    </div>
  );
};

export default TransferRequestForm;
