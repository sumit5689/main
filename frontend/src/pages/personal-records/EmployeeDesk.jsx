import React, { useState, useEffect } from 'react';
import { User, Calendar, MapPin, Award, DollarSign } from 'lucide-react';
import { api } from '../../services/api';

const EmployeeDesk = () => {
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        // Try fetching first employee as active profile
        const list = await api.get('/hr/employees');
        if (list && list.length > 0) {
          setEmployee(list[0]);
        } else {
          // Mock profile if database is empty
          setEmployee({
            firstName: 'Sarah',
            lastName: 'Connor',
            employeeCode: 'EMP-9002',
            email: 'sarah.c@enterprise.com',
            dateOfJoining: '2022-04-15',
            baseSalary: 85000,
            status: 'ACTIVE',
            department: { departmentName: 'Information Security' },
            role: { roleName: 'SecOps Lead' }
          });
        }
      } catch (error) {
        console.warn("Backend offline, using mock employee profile.");
        setEmployee({
          firstName: 'Sarah',
          lastName: 'Connor',
          employeeCode: 'EMP-9002',
          email: 'sarah.c@enterprise.com',
          dateOfJoining: '2022-04-15',
          baseSalary: 85000,
          status: 'ACTIVE',
          department: { departmentName: 'Information Security' },
          role: { roleName: 'SecOps Lead' }
        });
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading) return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading your desk...</div>;

  return (
    <div>
      <div style={{ marginBottom: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
        <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: 600 }}>
          {employee.firstName.charAt(0)}{employee.lastName.charAt(0)}
        </div>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 700 }}>Welcome, {employee.firstName} {employee.lastName}</h1>
          <p style={{ color: 'var(--text-muted)' }}>{employee.role?.roleName} | {employee.department?.departmentName}</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        
        {/* Profile Card */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <h3 style={{ fontSize: '1.125rem', fontWeight: 600, borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>Personal Profile</h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <div>
              <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>EMPLOYEE CODE</span>
              <span style={{ fontWeight: 600, fontSize: '1rem' }}>{employee.employeeCode}</span>
            </div>
            <div>
              <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>EMAIL ADDRESS</span>
              <span style={{ fontWeight: 600, fontSize: '1rem' }}>{employee.email}</span>
            </div>
            <div>
              <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>DATE OF JOINING</span>
              <span style={{ fontWeight: 600, fontSize: '1rem' }}>{employee.dateOfJoining}</span>
            </div>
            <div>
              <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>ANNUAL COMPENSATION</span>
              <span style={{ fontWeight: 600, fontSize: '1rem', color: 'var(--secondary)' }}>${employee.baseSalary.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Quick Stats Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ padding: '0.75rem', backgroundColor: '#ECFDF5', color: '#10B981', borderRadius: 'var(--radius-md)' }}>
              <Calendar size={24} />
            </div>
            <div>
              <h4 style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Attendance Status</h4>
              <span style={{ fontWeight: 700, fontSize: '1.25rem' }}>96.4% Present</span>
            </div>
          </div>

          <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ padding: '0.75rem', backgroundColor: '#EFF6FF', color: 'var(--primary)', borderRadius: 'var(--radius-md)' }}>
              <MapPin size={24} />
            </div>
            <div>
              <h4 style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Location</h4>
              <span style={{ fontWeight: 700, fontSize: '1.25rem' }}>New York HQ</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default EmployeeDesk;
