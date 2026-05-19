import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { api } from '../../services/api';

const RoleMaster = () => {
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    roleName: '',
    roleCode: '',
    description: '',
    hierarchyLevel: 1,
    isActive: true
  });

  useEffect(() => {
    fetchRoles();
  }, []);

  const fetchRoles = async () => {
    try {
      setLoading(true);
      const data = await api.get('/master/roles');
      setRoles(data);
    } catch (error) {
      console.error('Error fetching roles:', error);
      alert('Failed to load roles from backend.');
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
      await api.post('/master/roles', formData);
      setIsModalOpen(false);
      setFormData({ roleName: '', roleCode: '', description: '', hierarchyLevel: 1, isActive: true });
      fetchRoles();
    } catch (error) {
      console.error('Error saving role:', error);
      alert('Failed to save role.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this role?')) {
      try {
        await api.delete(`/master/roles/${id}`);
        fetchRoles();
      } catch (error) {
        console.error('Error deleting role:', error);
        alert('Failed to delete role.');
      }
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Role Management</h2>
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
          Add Role
        </button>
      </div>

      {isModalOpen && (
        <div style={{ padding: '1.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', marginBottom: '2rem', backgroundColor: 'var(--background)' }}>
          <h3 style={{ marginBottom: '1rem', fontWeight: 600 }}>Create New Role</h3>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <input type="text" name="roleName" value={formData.roleName} onChange={handleChange} placeholder="Role Name" required style={{ padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)' }} />
            <input type="text" name="roleCode" value={formData.roleCode} onChange={handleChange} placeholder="Role Code (e.g. ADM)" required style={{ padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)' }} />
            <input type="number" name="hierarchyLevel" value={formData.hierarchyLevel} onChange={handleChange} placeholder="Hierarchy Level (1-10)" min="1" max="10" required style={{ padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)' }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input type="checkbox" name="isActive" checked={formData.isActive} onChange={handleChange} id="isActive" />
              <label htmlFor="isActive">Is Active</label>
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
        <p>Loading roles...</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid var(--border)', color: 'var(--text-muted)' }}>
              <th style={{ padding: '1rem' }}>Code</th>
              <th style={{ padding: '1rem' }}>Role Name</th>
              <th style={{ padding: '1rem' }}>Description</th>
              <th style={{ padding: '1rem' }}>Hierarchy Level</th>
              <th style={{ padding: '1rem' }}>Status</th>
              <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {roles.map(role => (
              <tr key={role.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '1rem', fontWeight: 600 }}>{role.roleCode}</td>
                <td style={{ padding: '1rem', fontWeight: 500 }}>{role.roleName}</td>
                <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>{role.description}</td>
                <td style={{ padding: '1rem' }}>{role.hierarchyLevel}</td>
                <td style={{ padding: '1rem' }}>
                  <span style={{ 
                    padding: '0.25rem 0.75rem', 
                    backgroundColor: role.isActive ? 'var(--secondary)' : '#EF4444', 
                    color: 'white', 
                    borderRadius: '999px',
                    fontSize: '0.75rem',
                    fontWeight: 600
                  }}>
                    {role.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td style={{ padding: '1rem', textAlign: 'right' }}>
                  <button style={{ color: 'var(--primary)', marginRight: '1rem' }}><Edit2 size={18} /></button>
                  <button onClick={() => handleDelete(role.id)} style={{ color: '#EF4444' }}><Trash2 size={18} /></button>
                </td>
              </tr>
            ))}
            {roles.length === 0 && (
              <tr>
                <td colSpan="6" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>No roles configured. Add one above!</td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default RoleMaster;
