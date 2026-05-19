import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { Download, Users, Briefcase, Award, TrendingUp } from 'lucide-react';

const DemographicsReport = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const data = await api.get('/hr/employees');
      setEmployees(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const getDepartmentStats = () => {
    const stats = {};
    employees.forEach(emp => {
      const dept = emp.department || 'Unassigned';
      stats[dept] = (stats[dept] || 0) + 1;
    });
    return Object.entries(stats).map(([name, count]) => ({ name, count }));
  };

  const getDesignationStats = () => {
    const stats = {};
    employees.forEach(emp => {
      const des = emp.designation || 'Unassigned';
      stats[des] = (stats[des] || 0) + 1;
    });
    return Object.entries(stats).map(([name, count]) => ({ name, count }));
  };

  if (loading) {
    return (
      <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
        Loading Demographic Analytics...
      </div>
    );
  }

  const deptStats = getDepartmentStats();
  const desStats = getDesignationStats();

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Employee Demographics Analytics</h2>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Real-time organizational structure breakdown.</p>
        </div>
        <button
          onClick={() => window.print()}
          className="btn btn-primary"
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
        >
          <Download size={16} />
          Print Report
        </button>
      </div>

      {/* Highlights Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '3rem' }}>
        <div className="card" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '0.75rem', backgroundColor: '#EFF6FF', color: '#2563EB', borderRadius: '50%' }}>
            <Users size={20} />
          </div>
          <div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Total Roster</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{employees.length}</div>
          </div>
        </div>

        <div className="card" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '0.75rem', backgroundColor: '#F0FDF4', color: '#16A34A', borderRadius: '50%' }}>
            <Briefcase size={20} />
          </div>
          <div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Departments</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{deptStats.length}</div>
          </div>
        </div>

        <div className="card" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '0.75rem', backgroundColor: '#FEF3C7', color: '#D97706', borderRadius: '50%' }}>
            <Award size={20} />
          </div>
          <div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Designations</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{desStats.length}</div>
          </div>
        </div>

        <div className="card" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '0.75rem', backgroundColor: '#FAF5FF', color: '#9333EA', borderRadius: '50%' }}>
            <TrendingUp size={20} />
          </div>
          <div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Active Status</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>
              {employees.filter(e => e.isActive !== false).length}
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        {/* Department Distribution */}
        <div className="card" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '1.25rem' }}>Departmental Breakdown</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {deptStats.length === 0 ? (
              <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>No data available.</div>
            ) : (
              deptStats.map(stat => (
                <div key={stat.name}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', marginBottom: '0.25rem' }}>
                    <span style={{ fontWeight: 500 }}>{stat.name}</span>
                    <span style={{ color: 'var(--text-muted)' }}>{stat.count} ({Math.round((stat.count / employees.length) * 100)}%)</span>
                  </div>
                  <div style={{ height: '8px', backgroundColor: 'var(--border)', borderRadius: '4px', overflow: 'hidden' }}>
                    <div 
                      style={{ 
                        height: '100%', 
                        width: `${(stat.count / employees.length) * 100}%`, 
                        backgroundColor: '#3B82F6',
                        borderRadius: '4px'
                      }} 
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Designation Distribution */}
        <div className="card" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '1.25rem' }}>Designation Ratios</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {desStats.length === 0 ? (
              <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>No data available.</div>
            ) : (
              desStats.map(stat => (
                <div key={stat.name}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', marginBottom: '0.25rem' }}>
                    <span style={{ fontWeight: 500 }}>{stat.name}</span>
                    <span style={{ color: 'var(--text-muted)' }}>{stat.count} ({Math.round((stat.count / employees.length) * 100)}%)</span>
                  </div>
                  <div style={{ height: '8px', backgroundColor: 'var(--border)', borderRadius: '4px', overflow: 'hidden' }}>
                    <div 
                      style={{ 
                        height: '100%', 
                        width: `${(stat.count / employees.length) * 100}%`, 
                        backgroundColor: '#8B5CF6',
                        borderRadius: '4px'
                      }} 
                    />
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

export default DemographicsReport;
