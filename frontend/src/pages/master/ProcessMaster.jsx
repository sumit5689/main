import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { api } from '../../services/api';

const ProcessMaster = () => {
  const [processes, setProcesses] = useState([]);
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [formData, setFormData] = useState({
    processName: '',
    processCode: '',
    ownerRoleId: '',
    description: '',
    isActive: true
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [processData, roleData] = await Promise.all([
        api.get('/master/processes'),
        api.get('/master/roles')
      ]);
      setProcesses(processData);
      setRoles(roleData);
    } catch (error) {
      console.error('Error fetching data:', error);
      alert('Failed to load processes from backend.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        ownerRoleId: formData.ownerRoleId ? Number(formData.ownerRoleId) : null
      };
      await api.post('/master/processes', payload);
      setIsModalOpen(false);
      setFormData({ processName: '', processCode: '', ownerRoleId: '', description: '', isActive: true });
      fetchData();
    } catch (error) {
      console.error('Error saving process:', error);
      alert('Failed to save process.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this process?')) {
      try {
        await api.delete(`/master/processes/${id}`);
        fetchData();
      } catch (error) {
        console.error('Error deleting process:', error);
        alert('Failed to delete process.');
      }
    }
  };

  const getRoleName = (roleId) => {
    const role = roles.find(r => r.id === roleId);
    return role ? role.roleName : 'None';
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Process Configuration</h2>
        <button 
          onClick={() => setIsModalOpen(true)}
          style={{ 
            backgroundColor: 'var(--primary)', 
            color: 'white', 
            padding: '0.5rem 1rem', 
            borderRadius: 'var(--radius-md)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontWeight: 500
          }}
        >
          <Plus size={18} />
          Add Process
        </button>
      </div>

      {isModalOpen && (
        <div style={{ padding: '1.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', marginBottom: '2rem', backgroundColor: 'var(--background)' }}>
          <h3 style={{ marginBottom: '1rem', fontWeight: 600 }}>Create New Process</h3>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <input type="text" name="processName" value={formData.processName} onChange={handleChange} placeholder="Process Name" required style={{ padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)' }} />
            <input type="text" name="processCode" value={formData.processCode} onChange={handleChange} placeholder="Process Code (e.g. TRF-001)" required style={{ padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)' }} />
            
            <select name="ownerRoleId" value={formData.ownerRoleId} onChange={handleChange} required style={{ padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', backgroundColor: 'white' }}>
              <option value="">Select Owner Role</option>
              {roles.map(r => (
                <option key={r.id} value={r.id}>{r.roleName}</option>
              ))}
            </select>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input type="checkbox" name="isActive" checked={formData.isActive} onChange={handleChange} id="procIsActive" />
              <label htmlFor="procIsActive">Is Active</label>
            </div>
            
            <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Description" style={{ gridColumn: '1 / -1', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)' }} />
            <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
              <button type="button" onClick={() => setIsModalOpen(false)} style={{ padding: '0.5rem 1rem' }}>Cancel</button>
              <button type="submit" style={{ padding: '0.5rem 1rem', backgroundColor: 'var(--primary)', color: 'white', borderRadius: 'var(--radius-md)' }}>Save</button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <p>Loading processes...</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid var(--border)', color: 'var(--text-muted)' }}>
              <th style={{ padding: '1rem' }}>Process Code</th>
              <th style={{ padding: '1rem' }}>Name</th>
              <th style={{ padding: '1rem' }}>Owner Role</th>
              <th style={{ padding: '1rem' }}>Description</th>
              <th style={{ padding: '1rem' }}>Status</th>
              <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {processes.map(process => (
              <tr key={process.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '1rem', fontWeight: 600 }}>{process.processCode}</td>
                <td style={{ padding: '1rem', fontWeight: 500 }}>{process.processName}</td>
                <td style={{ padding: '1rem' }}>{getRoleName(process.ownerRoleId)}</td>
                <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>{process.description}</td>
                <td style={{ padding: '1rem' }}>
                  <span style={{ 
                    padding: '0.25rem 0.75rem', 
                    backgroundColor: process.isActive ? 'var(--secondary)' : '#EF4444', 
                    color: 'white', 
                    borderRadius: '999px',
                    fontSize: '0.75rem',
                    fontWeight: 600
                  }}>
                    {process.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td style={{ padding: '1rem', textAlign: 'right' }}>
                  <button style={{ color: 'var(--primary)', marginRight: '1rem' }}><Edit2 size={18} /></button>
                  <button onClick={() => handleDelete(process.id)} style={{ color: '#EF4444' }}><Trash2 size={18} /></button>
                </td>
              </tr>
            ))}
            {processes.length === 0 && (
              <tr>
                <td colSpan="6" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>No processes configured. Add one above!</td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ProcessMaster;
