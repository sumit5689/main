import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { UserCheck, Award, Calendar, AlertCircle } from 'lucide-react';

const StatusChange = () => {
  const [employees, setEmployees] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    employeeId: '',
    oldStatus: 'PROBATION',
    newStatus: 'ACTIVE',
    effectiveDate: '',
    reason: '',
    extensionPeriodMonths: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const empData = await api.get('/hr/employees');
      const histData = await api.get('/status-change');
      setEmployees(empData);
      setHistory(histData);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleEmployeeChange = (e) => {
    const empId = e.target.value;
    const emp = employees.find(x => x.id.toString() === empId);
    setFormData({
      ...formData,
      employeeId: empId,
      oldStatus: emp ? emp.employmentStatus || 'PROBATION' : 'PROBATION'
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post('/status-change', {
        employeeId: formData.employeeId,
        oldStatus: formData.oldStatus,
        newStatus: formData.newStatus,
        effectiveDate: formData.effectiveDate,
        reason: formData.reason,
        extensionPeriodMonths: formData.extensionPeriodMonths ? parseInt(formData.extensionPeriodMonths) : null
      });
      alert('Status Change Issued Successfully!');
      setFormData({
        employeeId: '',
        oldStatus: 'PROBATION',
        newStatus: 'ACTIVE',
        effectiveDate: '',
        reason: '',
        extensionPeriodMonths: ''
      });
      fetchData();
    } catch (err) {
      console.error(err);
      alert('Error updating status.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading Employee Status Configurator...</div>;

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.8fr', gap: '2rem' }}>
      {/* Form Card */}
      <div className="card" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
          <UserCheck size={20} color="var(--primary)" />
          <h2 style={{ fontSize: '1.15rem', fontWeight: 600 }}>Configure Status / Extension</h2>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem' }}>Select Employee</label>
            <select 
              value={formData.employeeId} 
              onChange={handleEmployeeChange} 
              required 
              style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)' }}
            >
              <option value="">Choose Employee...</option>
              {employees.map(emp => (
                <option key={emp.id} value={emp.id}>{emp.fullName} ({emp.employeeCode})</option>
              ))}
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem' }}>Current Status</label>
              <input 
                type="text" 
                value={formData.oldStatus} 
                disabled 
                style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--border)' }} 
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem' }}>Target Status</label>
              <select 
                value={formData.newStatus} 
                onChange={(e) => setFormData({ ...formData, newStatus: e.target.value })} 
                required
                style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)' }}
              >
                <option value="ACTIVE">ACTIVE</option>
                <option value="PROBATION">PROBATION</option>
                <option value="SUSPENDED">SUSPENDED</option>
                <option value="TERMINATED">TERMINATED</option>
              </select>
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem' }}>Extension Period (Months - Optional)</label>
            <input 
              type="number" 
              placeholder="e.g. 6" 
              value={formData.extensionPeriodMonths}
              onChange={(e) => setFormData({ ...formData, extensionPeriodMonths: e.target.value })}
              style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)' }} 
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem' }}>Effective Date</label>
            <input 
              type="date" 
              value={formData.effectiveDate} 
              onChange={(e) => setFormData({ ...formData, effectiveDate: e.target.value })} 
              required
              style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)' }} 
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem' }}>Reason</label>
            <textarea 
              value={formData.reason} 
              onChange={(e) => setFormData({ ...formData, reason: e.target.value })} 
              rows="3"
              placeholder="Provide context for status transition..."
              style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)' }}
            />
          </div>

          <button 
            type="submit" 
            disabled={submitting} 
            className="btn btn-primary"
            style={{ width: '100%', padding: '0.75rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}
          >
            {submitting ? 'Updating DB...' : 'Apply Transition'}
          </button>
        </form>
      </div>

      {/* History Log Card */}
      <div className="card" style={{ padding: '1.5rem' }}>
        <h2 style={{ fontSize: '1.15rem', fontWeight: 600, marginBottom: '1.5rem' }}>Status Change Log History</h2>
        <div style={{ overflowY: 'auto', maxHeight: '500px' }}>
          {history.length === 0 ? (
            <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
              No status transitions recorded yet.
            </div>
          ) : (
            <table className="table" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--border)', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  <th style={{ padding: '0.5rem' }}>Employee</th>
                  <th style={{ padding: '0.5rem' }}>Transition</th>
                  <th style={{ padding: '0.5rem' }}>Effective</th>
                  <th style={{ padding: '0.5rem' }}>Reason</th>
                </tr>
              </thead>
              <tbody>
                {history.map(row => (
                  <tr key={row.id} style={{ borderBottom: '1px solid var(--border)', fontSize: '0.85rem' }}>
                    <td style={{ padding: '0.5rem', fontWeight: 500 }}>{row.employee ? row.employee.fullName : `ID: ${row.employeeId}`}</td>
                    <td style={{ padding: '0.5rem' }}>
                      <span style={{ textDecoration: 'line-through', color: 'var(--text-muted)', marginRight: '0.25rem' }}>{row.oldStatus}</span>
                      → 
                      <span style={{ fontWeight: 600, color: 'var(--primary)', marginLeft: '0.25rem' }}>{row.newStatus}</span>
                    </td>
                    <td style={{ padding: '0.5rem' }}>{row.effectiveDate}</td>
                    <td style={{ padding: '0.5rem', color: 'var(--text-muted)' }}>{row.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default StatusChange;
