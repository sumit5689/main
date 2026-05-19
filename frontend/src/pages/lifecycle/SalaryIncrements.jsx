import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { TrendingUp, Award, Calendar, DollarSign } from 'lucide-react';

const SalaryIncrements = () => {
  const [employees, setEmployees] = useState([]);
  const [increments, setIncrements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    employeeId: '',
    incrementType: 'REGULAR',
    previousSalary: '',
    newSalary: '',
    effectiveDate: '',
    remarks: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const empData = await api.get('/hr/employees');
      const incData = await api.get('/increment');
      setEmployees(empData);
      setIncrements(incData);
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
      previousSalary: '50000' // mock previous salary lookup
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post('/increment', {
        employeeId: formData.employeeId,
        incrementType: formData.incrementType,
        previousSalary: parseFloat(formData.previousSalary),
        newSalary: parseFloat(formData.newSalary),
        effectiveDate: formData.effectiveDate,
        remarks: formData.remarks
      });
      alert('Salary Increment issued successfully!');
      setFormData({
        employeeId: '',
        incrementType: 'REGULAR',
        previousSalary: '',
        newSalary: '',
        effectiveDate: '',
        remarks: ''
      });
      fetchData();
    } catch (err) {
      console.error(err);
      alert('Failed to issue salary increment.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading Salary Increment Configurator...</div>;

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.8fr', gap: '2rem' }}>
      {/* Form Card */}
      <div className="card" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
          <TrendingUp size={20} color="var(--primary)" />
          <h2 style={{ fontSize: '1.15rem', fontWeight: 600 }}>Configure Salary Increment</h2>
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

          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem' }}>Increment Type</label>
            <select 
              value={formData.incrementType} 
              onChange={(e) => setFormData({ ...formData, incrementType: e.target.value })} 
              required
              style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)' }}
            >
              <option value="REGULAR">REGULAR ANNUAL</option>
              <option value="PROMOTION">PROMOTION TRANSITION</option>
              <option value="SPECIAL">SPECIAL CONTRIBUTION</option>
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem' }}>Previous Base Salary</label>
              <input 
                type="number" 
                value={formData.previousSalary} 
                onChange={(e) => setFormData({ ...formData, previousSalary: e.target.value })}
                required
                style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)' }} 
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem' }}>New Proposed Salary</label>
              <input 
                type="number" 
                placeholder="e.g. 65000"
                value={formData.newSalary} 
                onChange={(e) => setFormData({ ...formData, newSalary: e.target.value })} 
                required
                style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)' }} 
              />
            </div>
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
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem' }}>Remarks</label>
            <textarea 
              value={formData.remarks} 
              onChange={(e) => setFormData({ ...formData, remarks: e.target.value })} 
              rows="3"
              placeholder="Provide background context for salary adjustment..."
              style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)' }}
            />
          </div>

          <button 
            type="submit" 
            disabled={submitting} 
            className="btn btn-primary"
            style={{ width: '100%', padding: '0.75rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}
          >
            {submitting ? 'Applying Adjustment...' : 'Issue Salary Increment'}
          </button>
        </form>
      </div>

      {/* History Log Card */}
      <div className="card" style={{ padding: '1.5rem' }}>
        <h2 style={{ fontSize: '1.15rem', fontWeight: 600, marginBottom: '1.5rem' }}>Issued Salary Increments</h2>
        <div style={{ overflowY: 'auto', maxHeight: '500px' }}>
          {increments.length === 0 ? (
            <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
              No salary increment orders issued yet.
            </div>
          ) : (
            <table className="table" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--border)', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  <th style={{ padding: '0.5rem' }}>Employee</th>
                  <th style={{ padding: '0.5rem' }}>Previous Salary</th>
                  <th style={{ padding: '0.5rem' }}>New Salary</th>
                  <th style={{ padding: '0.5rem' }}>Effective</th>
                </tr>
              </thead>
              <tbody>
                {increments.map(row => (
                  <tr key={row.id} style={{ borderBottom: '1px solid var(--border)', fontSize: '0.85rem' }}>
                    <td style={{ padding: '0.5rem', fontWeight: 500 }}>{row.employee ? row.employee.fullName : `ID: ${row.employeeId}`}</td>
                    <td style={{ padding: '0.5rem', color: 'var(--text-muted)' }}>${row.previousSalary}</td>
                    <td style={{ padding: '0.5rem', fontWeight: 600, color: 'green' }}>${row.newSalary}</td>
                    <td style={{ padding: '0.5rem' }}>{row.effectiveDate}</td>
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

export default SalaryIncrements;
