import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { CalendarDays, Clock, FileText } from 'lucide-react';

const AttendanceRecords = () => {
  const [employees, setEmployees] = useState([]);
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    employeeId: '',
    attendanceDate: '',
    inTime: '',
    outTime: '',
    status: 'PRESENT'
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const empData = await api.get('/hr/employees');
      const attData = await api.get('/attendance');
      setEmployees(empData);
      setRecords(attData);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post('/attendance', {
        employeeId: formData.employeeId,
        attendanceDate: formData.attendanceDate,
        inTime: formData.inTime || null,
        outTime: formData.outTime || null,
        status: formData.status
      });
      alert('Attendance Record logged successfully!');
      setFormData({
        employeeId: '',
        attendanceDate: '',
        inTime: '',
        outTime: '',
        status: 'PRESENT'
      });
      fetchData();
    } catch (err) {
      console.error(err);
      alert('Failed to log attendance record.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading Attendance Audit Console...</div>;

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.8fr', gap: '2rem' }}>
      {/* Form Card */}
      <div className="card" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
          <CalendarDays size={20} color="var(--primary)" />
          <h2 style={{ fontSize: '1.15rem', fontWeight: 600 }}>Log Attendance Record</h2>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem' }}>Select Employee</label>
            <select 
              value={formData.employeeId} 
              onChange={(e) => setFormData({ ...formData, employeeId: e.target.value })} 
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
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem' }}>Attendance Status</label>
            <select 
              value={formData.status} 
              onChange={(e) => setFormData({ ...formData, status: e.target.value })} 
              required
              style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)' }}
            >
              <option value="PRESENT">PRESENT</option>
              <option value="ABSENT">ABSENT</option>
              <option value="PRESENT_ON_DUTY">PRESENT ON DUTY</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem' }}>Attendance Date</label>
            <input 
              type="date" 
              value={formData.attendanceDate} 
              onChange={(e) => setFormData({ ...formData, attendanceDate: e.target.value })} 
              required
              style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)' }} 
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem' }}>Punch In Time</label>
              <input 
                type="text" 
                placeholder="e.g. 09:00"
                value={formData.inTime} 
                onChange={(e) => setFormData({ ...formData, inTime: e.target.value })}
                style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)' }} 
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem' }}>Punch Out Time</label>
              <input 
                type="text" 
                placeholder="e.g. 17:00"
                value={formData.outTime} 
                onChange={(e) => setFormData({ ...formData, outTime: e.target.value })} 
                style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)' }} 
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={submitting} 
            className="btn btn-primary"
            style={{ width: '100%', padding: '0.75rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}
          >
            {submitting ? 'Logging Record...' : 'Log Attendance'}
          </button>
        </form>
      </div>

      {/* History Log Card */}
      <div className="card" style={{ padding: '1.5rem' }}>
        <h2 style={{ fontSize: '1.15rem', fontWeight: 600, marginBottom: '1.5rem' }}>Attendance Audit Logs</h2>
        <div style={{ overflowY: 'auto', maxHeight: '500px' }}>
          {records.length === 0 ? (
            <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
              No attendance records logged in DB yet.
            </div>
          ) : (
            <table className="table" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--border)', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  <th style={{ padding: '0.5rem' }}>Employee</th>
                  <th style={{ padding: '0.5rem' }}>Date</th>
                  <th style={{ padding: '0.5rem' }}>Timings</th>
                  <th style={{ padding: '0.5rem' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {records.map(row => (
                  <tr key={row.id} style={{ borderBottom: '1px solid var(--border)', fontSize: '0.85rem' }}>
                    <td style={{ padding: '0.5rem', fontWeight: 500 }}>{row.employee ? row.employee.fullName : `ID: ${row.employeeId}`}</td>
                    <td style={{ padding: '0.5rem' }}>{row.attendanceDate}</td>
                    <td style={{ padding: '0.5rem', color: 'var(--text-muted)' }}>{row.inTime || '--'} to {row.outTime || '--'}</td>
                    <td style={{ padding: '0.5rem' }}>
                      <span style={{ 
                        padding: '0.2rem 0.5rem', 
                        borderRadius: 'var(--radius-sm)', 
                        fontSize: '0.75rem', 
                        fontWeight: 600,
                        backgroundColor: row.status === 'PRESENT' ? '#DEF7EC' : '#FDE8E8', 
                        color: row.status === 'PRESENT' ? '#03543F' : '#9B1C1C' 
                      }}>
                        {row.status}
                      </span>
                    </td>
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

export default AttendanceRecords;
