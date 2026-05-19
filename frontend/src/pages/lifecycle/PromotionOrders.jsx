import React, { useState } from 'react';
import { Award, UserPlus, CheckCircle, ListPlus } from 'lucide-react';

const PromotionOrders = () => {
  const [activeTab, setActiveTab] = useState('dueList');

  const [dueList, setDueList] = useState([
    { code: 'EMP-9004', name: 'Robert Chen', currentRole: 'Junior Architect', currentGrade: 'G2', score: '4.8/5.0', eligibility: 'Exceeded Tenure (3.2 years)' },
    { code: 'EMP-9008', name: 'Alisha Vance', currentRole: 'QA Analyst', currentGrade: 'G1', score: '4.6/5.0', eligibility: 'Performance Driven' }
  ]);

  const [activePromotions, setActivePromotions] = useState([
    { id: 'PROMO-401', employee: 'David Miller', fromRole: 'Lead dev', toRole: 'Principal Architect', increment: '15%', date: '2025-11-15', status: 'VALIDATED' }
  ]);

  const [formData, setFormData] = useState({
    employeeCode: '',
    targetRole: '',
    targetGrade: '',
    salaryAdjustment: '',
    effectiveDate: ''
  });

  const handleCreateOrder = (e) => {
    e.preventDefault();
    const newPromo = {
      id: `PROMO-${Math.floor(Math.random() * 900) + 100}`,
      employee: formData.employeeCode,
      fromRole: 'Current Role',
      toRole: formData.targetRole,
      increment: formData.salaryAdjustment + '%',
      date: formData.effectiveDate,
      status: 'PENDING_VALIDATION'
    };
    setActivePromotions([newPromo, ...activePromotions]);
    alert('Promotion Order successfully drafted and sent for validation!');
    setFormData({ employeeCode: '', targetRole: '', targetGrade: '', salaryAdjustment: '', effectiveDate: '' });
    setActiveTab('activePromo');
  };

  const handleValidate = (id) => {
    setActivePromotions(activePromotions.map(p => p.id === id ? { ...p, status: 'VALIDATED' } : p));
    alert(`Promotion Order ${id} has been validated and authorized!`);
  };

  return (
    <div>
      <div style={{ marginBottom: '2rem', display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
        <div style={{ padding: '0.75rem', backgroundColor: '#EFF6FF', color: 'var(--primary)', borderRadius: 'var(--radius-md)' }}>
          <Award size={24} />
        </div>
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>HR Promotion Center</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Track grade escalations, due listings, and authorized promotion logs.</p>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid var(--border)', marginBottom: '2rem' }}>
        <button 
          onClick={() => setActiveTab('dueList')}
          style={{ padding: '0.75rem 1rem', border: 'none', borderBottom: activeTab === 'dueList' ? '2px solid var(--primary)' : 'none', background: 'none', cursor: 'pointer', fontWeight: 600, color: activeTab === 'dueList' ? 'var(--primary)' : 'var(--text-muted)' }}
        >
          Promotion Due List
        </button>
        <button 
          onClick={() => setActiveTab('issueOrder')}
          style={{ padding: '0.75rem 1rem', border: 'none', borderBottom: activeTab === 'issueOrder' ? '2px solid var(--primary)' : 'none', background: 'none', cursor: 'pointer', fontWeight: 600, color: activeTab === 'issueOrder' ? 'var(--primary)' : 'var(--text-muted)' }}
        >
          Draft Promotion Order
        </button>
        <button 
          onClick={() => setActiveTab('activePromo')}
          style={{ padding: '0.75rem 1rem', border: 'none', borderBottom: activeTab === 'activePromo' ? '2px solid var(--primary)' : 'none', background: 'none', cursor: 'pointer', fontWeight: 600, color: activeTab === 'activePromo' ? 'var(--primary)' : 'var(--text-muted)' }}
        >
          Order Logs & Validation
        </button>
      </div>

      {/* Tab Contents */}
      {activeTab === 'dueList' && (
        <div>
          <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '1rem' }}>Eligible Employees (System Evaluated)</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--border)' }}>
                <th style={{ padding: '0.75rem' }}>Emp Code</th>
                <th style={{ padding: '0.75rem' }}>Employee Name</th>
                <th style={{ padding: '0.75rem' }}>Current Role</th>
                <th style={{ padding: '0.75rem' }}>Appraisal Score</th>
                <th style={{ padding: '0.75rem' }}>Due Factor</th>
                <th style={{ padding: '0.75rem', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {dueList.map(emp => (
                <tr key={emp.code} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '0.75rem', fontWeight: 600 }}>{emp.code}</td>
                  <td style={{ padding: '0.75rem' }}>{emp.name}</td>
                  <td style={{ padding: '0.75rem' }}>{emp.currentRole} ({emp.currentGrade})</td>
                  <td style={{ padding: '0.75rem', color: '#10B981', fontWeight: 600 }}>{emp.score}</td>
                  <td style={{ padding: '0.75rem', fontSize: '0.875rem' }}>{emp.eligibility}</td>
                  <td style={{ padding: '0.75rem', textAlign: 'right' }}>
                    <button 
                      onClick={() => {
                        setFormData({ ...formData, employeeCode: emp.code });
                        setActiveTab('issueOrder');
                      }}
                      style={{ padding: '0.25rem 0.75rem', backgroundColor: 'var(--primary)', color: 'white', borderRadius: 'var(--radius-md)', border: 'none', cursor: 'pointer' }}
                    >
                      Draft Order
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'issueOrder' && (
        <form onSubmit={handleCreateOrder} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', maxWidth: '700px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: 600 }}>Employee Code</label>
            <input 
              type="text" 
              value={formData.employeeCode} 
              onChange={e => setFormData({ ...formData, employeeCode: e.target.value })} 
              placeholder="e.g. EMP-9004" 
              required 
              style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)' }} 
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: 600 }}>Proposed Grade</label>
            <select 
              value={formData.targetGrade} 
              onChange={e => setFormData({ ...formData, targetGrade: e.target.value })} 
              required 
              style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)' }}
            >
              <option value="">Select Target Grade...</option>
              <option value="G2">G2 (Intermediate)</option>
              <option value="G3">G3 (Senior Specialist)</option>
              <option value="G4">G4 (Director Level)</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: 600 }}>Target Role Designation</label>
            <input 
              type="text" 
              value={formData.targetRole} 
              onChange={e => setFormData({ ...formData, targetRole: e.target.value })} 
              placeholder="e.g. Architect Lead" 
              required 
              style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)' }} 
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: 600 }}>Salary Scale Increment (%)</label>
            <input 
              type="number" 
              value={formData.salaryAdjustment} 
              onChange={e => setFormData({ ...formData, salaryAdjustment: e.target.value })} 
              placeholder="e.g. 15" 
              required 
              style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)' }} 
            />
          </div>

          <div style={{ gridColumn: '1 / -1' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: 600 }}>Effective Executive Date</label>
            <input 
              type="date" 
              value={formData.effectiveDate} 
              onChange={e => setFormData({ ...formData, effectiveDate: e.target.value })} 
              required 
              style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)' }} 
            />
          </div>

          <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1rem' }}>
            <button type="submit" style={{ padding: '0.5rem 1.5rem', backgroundColor: 'var(--primary)', color: 'white', border: 'none', borderRadius: 'var(--radius-md)', fontWeight: 600, cursor: 'pointer' }}>
              Issue Order Details
            </button>
          </div>
        </form>
      )}

      {activeTab === 'activePromo' && (
        <div>
          <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '1rem' }}>Promotion Orders Log</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {activePromotions.map(promo => (
              <div key={promo.id} style={{ border: '1px solid var(--border)', padding: '1.5rem', borderRadius: 'var(--radius-md)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'white' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.25rem' }}>
                    <h4 style={{ fontSize: '1.125rem', fontWeight: 600 }}>{promo.employee}</h4>
                    <span style={{ fontSize: '0.75rem', backgroundColor: promo.status === 'VALIDATED' ? '#D1FAE5' : '#FEF3C7', color: promo.status === 'VALIDATED' ? '#065F46' : '#92400E', padding: '0.2rem 0.5rem', borderRadius: '999px', fontWeight: 600 }}>
                      {promo.status}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                    <span>Route: <strong>{promo.fromRole}</strong> → <strong>{promo.toRole}</strong></span>
                    <span style={{ margin: '0 0.5rem' }}>|</span>
                    <span>Inc: <strong style={{ color: 'var(--secondary)' }}>{promo.increment}</strong></span>
                    <span style={{ margin: '0 0.5rem' }}>|</span>
                    <span>Effective: {promo.date}</span>
                  </div>
                </div>

                {promo.status === 'PENDING_VALIDATION' && (
                  <button 
                    onClick={() => handleValidate(promo.id)}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', backgroundColor: '#10B981', color: 'white', borderRadius: 'var(--radius-md)', border: 'none', cursor: 'pointer', fontWeight: 600 }}
                  >
                    <CheckCircle size={16} /> Validate Order
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PromotionOrders;
