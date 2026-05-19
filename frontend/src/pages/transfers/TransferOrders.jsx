import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { Send, FileText, Calendar, ShieldCheck } from 'lucide-react';

const TransferOrders = () => {
  const [employees, setEmployees] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    employeeId: '',
    oldDepartment: '',
    newDepartment: '',
    oldDesignation: '',
    newDesignation: '',
    transferDate: '',
    reason: '',
    status: 'ISSUED'
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const empData = await api.get('/hr/employees');
      const orderData = await api.get('/transfer-order');
      setEmployees(empData);
      setOrders(orderData);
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
      oldDepartment: emp ? emp.department?.name || 'Unassigned' : 'Unassigned',
      oldDesignation: emp ? emp.role?.roleName || 'Staff' : 'Staff'
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post('/transfer-order', formData);
      alert('Formal Transfer Order Issued successfully!');
      setFormData({
        employeeId: '',
        oldDepartment: '',
        newDepartment: '',
        oldDesignation: '',
        newDesignation: '',
        transferDate: '',
        reason: '',
        status: 'ISSUED'
      });
      fetchData();
    } catch (err) {
      console.error(err);
      alert('Failed to issue transfer order.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading Transfer Orders Configurator...</div>;

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.8fr', gap: '2rem' }}>
      {/* Form Card */}
      <div className="card" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
          <ShieldCheck size={20} color="var(--primary)" />
          <h2 style={{ fontSize: '1.15rem', fontWeight: 600 }}>Issue Transfer Order</h2>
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
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem' }}>Current Dept</label>
              <input 
                type="text" 
                value={formData.oldDepartment} 
                disabled 
                style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--border)' }} 
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem' }}>Target Dept</label>
              <select 
                value={formData.newDepartment} 
                onChange={(e) => setFormData({ ...formData, newDepartment: e.target.value })} 
                required
                style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)' }}
              >
                <option value="">Select...</option>
                <option value="Information Technology">Information Technology</option>
                <option value="Human Resources">Human Resources</option>
                <option value="Finance">Finance</option>
                <option value="Operations">Operations</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem' }}>Current Role</label>
              <input 
                type="text" 
                value={formData.oldDesignation} 
                disabled 
                style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--border)' }} 
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem' }}>Target Designation</label>
              <input 
                type="text" 
                placeholder="e.g. Senior Manager" 
                value={formData.newDesignation} 
                onChange={(e) => setFormData({ ...formData, newDesignation: e.target.value })} 
                required
                style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)' }} 
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem' }}>Transfer Date</label>
            <input 
              type="date" 
              value={formData.transferDate} 
              onChange={(e) => setFormData({ ...formData, transferDate: e.target.value })} 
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
              placeholder="Provide background context for transfers..."
              style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)' }}
            />
          </div>

          <button 
            type="submit" 
            disabled={submitting} 
            className="btn btn-primary"
            style={{ width: '100%', padding: '0.75rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}
          >
            {submitting ? 'Issuing in DB...' : 'Issue Transfer Order'}
          </button>
        </form>
      </div>

      {/* History Log Card */}
      <div className="card" style={{ padding: '1.5rem' }}>
        <h2 style={{ fontSize: '1.15rem', fontWeight: 600, marginBottom: '1.5rem' }}>Issued Transfer Orders</h2>
        <div style={{ overflowY: 'auto', maxHeight: '500px' }}>
          {orders.length === 0 ? (
            <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
              No transfer orders issued yet.
            </div>
          ) : (
            <table className="table" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--border)', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  <th style={{ padding: '0.5rem' }}>Employee</th>
                  <th style={{ padding: '0.5rem' }}>Target Dept</th>
                  <th style={{ padding: '0.5rem' }}>Designation</th>
                  <th style={{ padding: '0.5rem' }}>Date</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(row => (
                  <tr key={row.id} style={{ borderBottom: '1px solid var(--border)', fontSize: '0.85rem' }}>
                    <td style={{ padding: '0.5rem', fontWeight: 500 }}>{row.employee ? row.employee.fullName : `ID: ${row.employeeId}`}</td>
                    <td style={{ padding: '0.5rem' }}>{row.newDepartment}</td>
                    <td style={{ padding: '0.5rem' }}>{row.newDesignation}</td>
                    <td style={{ padding: '0.5rem' }}>{row.transferDate}</td>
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

export default TransferOrders;
