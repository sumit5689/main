import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { api } from '../../services/api';

const GenericMasterCRUD = ({ title, description, endpoint, fields }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Initialize form state dynamically based on fields prop
  const initialState = fields.reduce((acc, field) => {
    acc[field.name] = field.type === 'checkbox' ? true : '';
    return acc;
  }, {});
  
  const [formData, setFormData] = useState(initialState);

  useEffect(() => {
    fetchData();
    // For prototyping without backend, we load mock data if API fails
  }, [endpoint]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const result = await api.get(endpoint);
      const formattedData = result.map(item => {
        let parsedMetadata = {};
        if (item.metadata) {
          try {
            parsedMetadata = JSON.parse(item.metadata);
          } catch (e) {
            console.warn("Failed to parse metadata", e);
          }
        }
        return {
          ...item,
          ...parsedMetadata,
          id: item.id
        };
      });
      setData(formattedData);
    } catch (error) {
      console.warn(`Backend not ready for ${endpoint}, using empty state.`);
      setData([]);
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
      let code = '';
      let name = '';
      let description = '';
      
      Object.keys(formData).forEach(key => {
        if (key.toLowerCase().includes('code')) code = formData[key];
        if (key.toLowerCase().includes('name') || key.toLowerCase().includes('text')) name = formData[key];
        if (key.toLowerCase().includes('desc')) description = formData[key];
      });

      const payload = {
        code,
        name,
        description,
        metadata: JSON.stringify(formData),
        isActive: formData.isActive !== undefined ? formData.isActive : true
      };

      await api.post(endpoint, payload);
      setIsModalOpen(false);
      setFormData(initialState);
      fetchData();
      alert('Record saved successfully!');
    } catch (error) {
      console.error('Save error', error);
      alert('Failed to save record.');
    }
  };
 
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      try {
        const baseEndpoint = endpoint.split('?')[0];
        await api.delete(`${baseEndpoint}/${id}`);
        fetchData();
      } catch (error) {
        console.error('Delete error', error);
      }
    }
  };

  return (
    <div style={{ marginBottom: '3rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>{title}</h3>
          {description && <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>{description}</p>}
        </div>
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
          Add New
        </button>
      </div>

      {isModalOpen && (
        <div style={{ padding: '1.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', marginBottom: '2rem', backgroundColor: 'var(--background)' }}>
          <h4 style={{ marginBottom: '1rem', fontWeight: 600 }}>Create / Edit Record</h4>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            
            {fields.map((field) => (
              <div key={field.name} style={{ gridColumn: field.fullWidth ? '1 / -1' : 'auto' }}>
                {field.type === 'checkbox' ? (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1.5rem' }}>
                    <input type="checkbox" name={field.name} checked={formData[field.name]} onChange={handleChange} id={field.name} />
                    <label htmlFor={field.name}>{field.label}</label>
                  </div>
                ) : field.type === 'select' ? (
                  <>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem' }}>{field.label}</label>
                    <select name={field.name} value={formData[field.name]} onChange={handleChange} required={field.required} style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', backgroundColor: 'white' }}>
                      <option value="">Select...</option>
                      {field.options?.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                    </select>
                  </>
                ) : (
                  <>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem' }}>{field.label}</label>
                    <input type={field.type || 'text'} name={field.name} value={formData[field.name]} onChange={handleChange} required={field.required} placeholder={field.placeholder} style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)' }} />
                  </>
                )}
              </div>
            ))}

            <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1rem' }}>
              <button type="button" onClick={() => setIsModalOpen(false)} style={{ padding: '0.5rem 1rem' }}>Cancel</button>
              <button type="submit" style={{ padding: '0.5rem 1rem', backgroundColor: 'var(--primary)', color: 'white', borderRadius: 'var(--radius-md)' }}>Save</button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <p>Loading {title}...</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', backgroundColor: 'white', borderRadius: 'var(--radius-md)', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
          <thead style={{ backgroundColor: '#F8FAFC' }}>
            <tr style={{ borderBottom: '1px solid var(--border)' }}>
              {fields.map(field => (
                <th key={field.name} style={{ padding: '0.75rem 1rem', fontWeight: 600, color: 'var(--text-muted)' }}>{field.label}</th>
              ))}
              <th style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map(row => (
              <tr key={row.id} style={{ borderBottom: '1px solid var(--border)' }}>
                {fields.map(field => (
                  <td key={field.name} style={{ padding: '0.75rem 1rem' }}>
                    {field.type === 'checkbox' ? (
                      <span style={{ padding: '0.2rem 0.5rem', backgroundColor: row[field.name] ? '#D1FAE5' : '#FEE2E2', color: row[field.name] ? '#065F46' : '#991B1B', borderRadius: '999px', fontSize: '0.75rem' }}>
                        {row[field.name] ? 'Yes' : 'No'}
                      </span>
                    ) : (
                      row[field.name]?.toString()
                    )}
                  </td>
                ))}
                <td style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>
                  <button style={{ color: 'var(--primary)', marginRight: '1rem', background: 'none', border: 'none', cursor: 'pointer' }}><Edit2 size={16} /></button>
                  <button onClick={() => handleDelete(row.id)} style={{ color: '#EF4444', background: 'none', border: 'none', cursor: 'pointer' }}><Trash2 size={16} /></button>
                </td>
              </tr>
            ))}
            {data.length === 0 && (
              <tr>
                <td colSpan={fields.length + 1} style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                  No records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default GenericMasterCRUD;
