import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { Calendar, FileText, CheckCircle, Clock } from 'lucide-react';

const AttendanceLeaveReport = () => {
  const [attendance, setAttendance] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const attData = await api.get('/attendance');
      const leaveData = await api.get('/leave-application');
      setAttendance(attData);
      setLeaves(leaveData);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const getAttendanceRate = () => {
    if (attendance.length === 0) return 100;
    const presents = attendance.filter(r => r.status === 'PRESENT' || r.status === 'PRESENT_ON_DUTY').length;
    return Math.round((presents / attendance.length) * 100);
  };

  if (loading) {
    return (
      <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
        Loading Attendance & Leave reports...
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Attendance & Leave Analysis</h2>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Live reporting of employee absences and attendance rates.</p>
        </div>
        <button
          onClick={() => window.print()}
          className="btn btn-primary"
        >
          Print Summary
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '3rem' }}>
        <div className="card" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '0.75rem', backgroundColor: '#EFF6FF', color: '#2563EB', borderRadius: '50%' }}>
            <Calendar size={20} />
          </div>
          <div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Attendance Rate</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{getAttendanceRate()}%</div>
          </div>
        </div>

        <div className="card" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '0.75rem', backgroundColor: '#FEF3C7', color: '#D97706', borderRadius: '50%' }}>
            <Clock size={20} />
          </div>
          <div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Pending Leaves</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>
              {leaves.filter(l => l.status === 'PENDING').length}
            </div>
          </div>
        </div>

        <div className="card" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '0.75rem', backgroundColor: '#F0FDF4', color: '#16A34A', borderRadius: '50%' }}>
            <CheckCircle size={20} />
          </div>
          <div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Approved Leaves</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>
              {leaves.filter(l => l.status === 'APPROVED').length}
            </div>
          </div>
        </div>

        <div className="card" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '0.75rem', backgroundColor: '#FAF5FF', color: '#9333EA', borderRadius: '50%' }}>
            <FileText size={20} />
          </div>
          <div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Total Records</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{attendance.length}</div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2rem' }}>
        {/* Recent Leaves list */}
        <div className="card" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '1.25rem' }}>Recent Leave Applications</h3>
          <table className="table" style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)', textAlign: 'left' }}>
                <th style={{ padding: '0.75rem 0' }}>Employee</th>
                <th style={{ padding: '0.75rem 0' }}>Type</th>
                <th style={{ padding: '0.75rem 0' }}>Dates</th>
                <th style={{ padding: '0.75rem 0' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {leaves.length === 0 ? (
                <tr>
                  <td colSpan="4" style={{ padding: '1rem 0', color: 'var(--text-muted)', textAlign: 'center' }}>
                    No leave requests found.
                  </td>
                </tr>
              ) : (
                leaves.slice(0, 5).map(l => (
                  <tr key={l.id} style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '0.75rem 0' }}>{l.employee ? l.employee.fullName : `ID: ${l.employeeId || 'System'}`}</td>
                    <td style={{ padding: '0.75rem 0' }}>{l.leaveType}</td>
                    <td style={{ padding: '0.75rem 0', fontSize: '0.875rem' }}>
                      {l.startDate} to {l.endDate}
                    </td>
                    <td style={{ padding: '0.75rem 0' }}>
                      <span className={`badge badge-${l.status === 'APPROVED' ? 'success' : l.status === 'PENDING' ? 'warning' : 'danger'}`}>
                        {l.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Daily Roster attendance snapshot */}
        <div className="card" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '1.25rem' }}>Recent Attendance Activity</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {attendance.length === 0 ? (
              <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem', textAlign: 'center' }}>
                No attendance activity logged.
              </div>
            ) : (
              attendance.slice(0, 5).map(record => (
                <div key={record.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
                  <div>
                    <div style={{ fontWeight: 500 }}>{record.employee ? record.employee.fullName : 'System Employee'}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Date: {record.attendanceDate}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ 
                      padding: '0.25rem 0.5rem', 
                      borderRadius: 'var(--radius-sm)', 
                      fontSize: '0.75rem', 
                      fontWeight: 600,
                      backgroundColor: record.status === 'PRESENT' ? '#DEF7EC' : '#FDE8E8', 
                      color: record.status === 'PRESENT' ? '#03543F' : '#9B1C1C' 
                    }}>
                      {record.status}
                    </span>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                      {record.inTime || '--'} - {record.outTime || '--'}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttendanceLeaveReport;
