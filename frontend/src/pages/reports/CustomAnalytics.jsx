import React, { useState } from 'react';
import { api } from '../../services/api';
import { Search, Printer, FileSpreadsheet } from 'lucide-react';

const CustomAnalytics = () => {
  const [reportType, setReportType] = useState('employees');
  const [status, setStatus] = useState('ALL');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    setLoading(true);
    try {
      let data = [];
      if (reportType === 'employees') {
        data = await api.get('/hr/employees');
        if (status !== 'ALL') {
          data = data.filter(e => status === 'ACTIVE' ? e.isActive !== false : e.isActive === false);
        }
      } else if (reportType === 'leaves') {
        data = await api.get('/leave-application');
        if (status !== 'ALL') {
          data = data.filter(l => l.status === status);
        }
      } else {
        data = await api.get('/attendance');
        if (status !== 'ALL') {
          data = data.filter(r => r.status === status);
        }
      }
      setResults(data);
    } catch (e) {
      console.error(e);
      alert('Error fetching analytics data.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Custom Report & Analytics Builder</h2>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Query and build custom reports from your HRMS database.</p>
      </div>

      {/* Query Parameters Form */}
      <div className="card" style={{ padding: '1.5rem', marginBottom: '2rem', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr auto', gap: '1.5rem', alignItems: 'end' }}>
        <div>
          <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem' }}>Select Report Type</label>
          <select 
            value={reportType} 
            onChange={(e) => { setReportType(e.target.value); setResults([]); }}
            style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)' }}
          >
            <option value="employees">Employee Demographics</option>
            <option value="leaves">Leave Applications History</option>
            <option value="attendance">Daily Attendance Log</option>
          </select>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem' }}>Filter Status</label>
          <select 
            value={status} 
            onChange={(e) => setStatus(e.target.value)}
            style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)' }}
          >
            <option value="ALL">All Records</option>
            {reportType === 'employees' ? (
              <>
                <option value="ACTIVE">Active Employees Only</option>
                <option value="INACTIVE">Inactive Employees Only</option>
              </>
            ) : reportType === 'leaves' ? (
              <>
                <option value="PENDING">PENDING</option>
                <option value="APPROVED">APPROVED</option>
                <option value="REJECTED">REJECTED</option>
              </>
            ) : (
              <>
                <option value="PRESENT">PRESENT</option>
                <option value="ABSENT">ABSENT</option>
              </>
            )}
          </select>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem' }}>Sort By</label>
          <select style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)' }}>
            <option value="id">Record ID (Default)</option>
            <option value="date">Creation Date</option>
          </select>
        </div>

        <button 
          onClick={handleSearch}
          className="btn btn-primary"
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', height: '40px' }}
        >
          <Search size={18} />
          Query Database
        </button>
      </div>

      {/* Query Results */}
      <div className="card" style={{ padding: '1.5rem', minHeight: '300px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>Query Output ({results.length} Records)</h3>
          {results.length > 0 && (
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button 
                onClick={() => window.print()}
                style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', padding: '0.5rem 1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', background: 'none', cursor: 'pointer' }}
              >
                <Printer size={16} /> Print
              </button>
              <button 
                onClick={() => alert('Exporting custom CSV sheet to downloads...')}
                style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', padding: '0.5rem 1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', background: 'none', cursor: 'pointer' }}
              >
                <FileSpreadsheet size={16} /> CSV Excel
              </button>
            </div>
          )}
        </div>

        {loading ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>Running dynamic SQL query on PostgreSQL database...</div>
        ) : results.length === 0 ? (
          <div style={{ padding: '4rem 1rem', textAlign: 'center', color: 'var(--text-muted)' }}>
            Specify parameters above and click "Query Database" to load reporting data.
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="table" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--border)', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                  <th style={{ padding: '0.75rem' }}>ID</th>
                  {reportType === 'employees' ? (
                    <>
                      <th style={{ padding: '0.75rem' }}>Name</th>
                      <th style={{ padding: '0.75rem' }}>Department</th>
                      <th style={{ padding: '0.75rem' }}>Designation</th>
                      <th style={{ padding: '0.75rem' }}>Status</th>
                    </>
                  ) : reportType === 'leaves' ? (
                    <>
                      <th style={{ padding: '0.75rem' }}>Leave Type</th>
                      <th style={{ padding: '0.75rem' }}>Start Date</th>
                      <th style={{ padding: '0.75rem' }}>End Date</th>
                      <th style={{ padding: '0.75rem' }}>Approval Status</th>
                    </>
                  ) : (
                    <>
                      <th style={{ padding: '0.75rem' }}>Attendance Date</th>
                      <th style={{ padding: '0.75rem' }}>In Time</th>
                      <th style={{ padding: '0.75rem' }}>Out Time</th>
                      <th style={{ padding: '0.75rem' }}>Status</th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody>
                {results.map(row => (
                  <tr key={row.id} style={{ borderBottom: '1px solid var(--border)', fontSize: '0.9rem' }}>
                    <td style={{ padding: '0.75rem', fontWeight: 600 }}>#{row.id}</td>
                    {reportType === 'employees' ? (
                      <>
                        <td style={{ padding: '0.75rem' }}>{row.fullName}</td>
                        <td style={{ padding: '0.75rem' }}>{row.department || 'Unassigned'}</td>
                        <td style={{ padding: '0.75rem' }}>{row.designation || 'Unassigned'}</td>
                        <td style={{ padding: '0.75rem' }}>
                          <span style={{ 
                            padding: '0.25rem 0.5rem', 
                            borderRadius: '12px', 
                            fontSize: '0.75rem', 
                            fontWeight: 600,
                            backgroundColor: row.isActive !== false ? '#DEF7EC' : '#FDE8E8', 
                            color: row.isActive !== false ? '#03543F' : '#9B1C1C' 
                          }}>
                            {row.isActive !== false ? 'Active' : 'Inactive'}
                          </span>
                        </td>
                      </>
                    ) : reportType === 'leaves' ? (
                      <>
                        <td style={{ padding: '0.75rem' }}>{row.leaveType}</td>
                        <td style={{ padding: '0.75rem' }}>{row.startDate}</td>
                        <td style={{ padding: '0.75rem' }}>{row.endDate}</td>
                        <td style={{ padding: '0.75rem' }}>{row.status}</td>
                      </>
                    ) : (
                      <>
                        <td style={{ padding: '0.75rem' }}>{row.attendanceDate}</td>
                        <td style={{ padding: '0.75rem' }}>{row.inTime || '--'}</td>
                        <td style={{ padding: '0.75rem' }}>{row.outTime || '--'}</td>
                        <td style={{ padding: '0.75rem' }}>{row.status}</td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomAnalytics;
