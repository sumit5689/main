import React, { useState } from 'react';

const PerformanceAppraisalForm = () => {
  const [formData, setFormData] = useState({
    reviewPeriod: '2025-H2',
    selfRating: 4,
    selfComments: ''
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Appraisal submitted for Manager Review.');
  };

  return (
    <div>
      <div style={{ marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Performance Appraisal</h2>
        <p style={{ color: 'var(--text-muted)' }}>Complete your self-assessment for the current cycle.</p>
      </div>

      <div style={{ backgroundColor: 'var(--primary-light)', padding: '1rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem' }}>
        <strong style={{ color: 'var(--primary)' }}>Current Cycle:</strong> {formData.reviewPeriod} <br />
        <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Deadline for submission: Dec 15th</span>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '600px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label style={{ fontWeight: 500, fontSize: '0.875rem' }}>Self Rating (1-5)</label>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <input 
              type="range" 
              name="selfRating" 
              min="1" 
              max="5" 
              value={formData.selfRating}
              onChange={handleChange}
              style={{ flex: 1 }}
            />
            <span style={{ fontWeight: 700, fontSize: '1.25rem', color: 'var(--primary)' }}>{formData.selfRating}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            <span>Needs Improvement (1)</span>
            <span>Outstanding (5)</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label style={{ fontWeight: 500, fontSize: '0.875rem' }}>Self Assessment Comments</label>
          <textarea 
            name="selfComments"
            value={formData.selfComments}
            onChange={handleChange}
            required
            rows={6}
            placeholder="Describe your achievements, challenges, and goals..."
            style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', outline: 'none', resize: 'vertical' }} 
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="submit" style={{ padding: '0.75rem 1.5rem', backgroundColor: 'var(--primary)', color: 'white', borderRadius: 'var(--radius-md)', fontWeight: 500 }}>
            Submit Appraisal
          </button>
        </div>
      </form>
    </div>
  );
};

export default PerformanceAppraisalForm;
