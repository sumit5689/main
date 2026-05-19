import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { api } from '../../services/api';

const OrganogramMaster = () => {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    departmentName: '',
    departmentCode: '',
    parentDepartmentId: '',
    description: '',
    isActive: true
  });

  useEffect(() => {
    fetchDepartments();
  }, []);

  const fetchDepartments = async () => {
    try {
      setLoading(true);
      const data = await api.get('/master/organogram');
      setDepartments(data);
    } catch (error) {
      console.error('Error fetching departments:', error);
      alert('Failed to load departments from backend.');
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
        parentDepartmentId: formData.parentDepartmentId ? Number(formData.parentDepartmentId) : null
      };
      await api.post('/master/organogram', payload);
      setIsModalOpen(false);
      setFormData({ departmentName: '', departmentCode: '', parentDepartmentId: '', description: '', isActive: true });
      fetchDepartments();
    } catch (error) {
      console.error('Error saving department:', error);
      alert('Failed to save department.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this department?')) {
      try {
        await api.delete(`/master/organogram/${id}`);
        fetchDepartments();
      } catch (error) {
        console.error('Error deleting department:', error);
        alert('Failed to delete department.');
      }
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Organogram / Departments</h2>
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
          Add Department
        </button>
      </div>

      {isModalOpen && (
        <div style={{ padding: '1.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', marginBottom: '2rem', backgroundColor: 'var(--background)' }}>
          <h3 style={{ marginBottom: '1rem', fontWeight: 600 }}>Create New Department</h3>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <input type="text" name="departmentName" value={formData.departmentName} onChange={handleChange} placeholder="Department Name" required style={{ padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)' }} />
            <input type="text" name="departmentCode" value={formData.departmentCode} onChange={handleChange} placeholder="Department Code (e.g. ENG)" required style={{ padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)' }} />
            
            <select name="parentDepartmentId" value={formData.parentDepartmentId} onChange={handleChange} style={{ padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', backgroundColor: 'white' }}>
              <option value="">No Parent (Root Level)</option>
              {departments.map(d => (
                <option key={d.id} value={d.id}>{d.departmentName}</option>
              ))}
            </select>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input type="checkbox" name="isActive" checked={formData.isActive} onChange={handleChange} id="deptIsActive" />
              <label htmlFor="deptIsActive">Is Active</label>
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
        <p>Loading departments...</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid var(--border)', color: 'var(--text-muted)' }}>
              <th style={{ padding: '1rem' }}>Code</th>
              <th style={{ padding: '1rem' }}>Department Name</th>
              <th style={{ padding: '1rem' }}>Parent Dept ID</th>
              <th style={{ padding: '1rem' }}>Status</th>
              <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {departments.map(dept => (
              <tr key={dept.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '1rem', fontWeight: 600 }}>{dept.departmentCode}</td>
                <td style={{ padding: '1rem', fontWeight: 500 }}>{dept.departmentName}</td>
                <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>{dept.parentDepartmentId || 'None (Root)'}</td>
                <td style={{ padding: '1rem' }}>
                  <span style={{ 
                    padding: '0.25rem 0.75rem', 
                    backgroundColor: dept.isActive ? 'var(--secondary)' : '#EF4444', 
                    color: 'white', 
                    borderRadius: '999px',
                    fontSize: '0.75rem',
                    fontWeight: 600
                  }}>
                    {dept.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td style={{ padding: '1rem', textAlign: 'right' }}>
                  <button style={{ color: 'var(--primary)', marginRight: '1rem' }}><Edit2 size={18} /></button>
                  <button onClick={() => handleDelete(dept.id)} style={{ color: '#EF4444' }}><Trash2 size={18} /></button>
                </td>
              </tr>
            ))}
            {departments.length === 0 && (
              <tr>
                <td colSpan="5" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>No departments configured. Add one above!</td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default OrganogramMaster;
