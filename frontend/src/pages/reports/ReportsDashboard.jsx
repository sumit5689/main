import React, { useState } from 'react';
import { Download, FileText, Loader2 } from 'lucide-react';

const ReportsDashboard = () => {
  const [downloading, setDownloading] = useState(false);

  const handleDownloadReport = async (reportName) => {
    setDownloading(true);
    try {
      // Direct call to our Spring Boot BIRT API
      const response = await fetch(`http://localhost:8080/api/reports/generate/${reportName}`);
      
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      
      // Convert to blob and trigger browser download
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${reportName}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Error downloading report:', error);
      alert('Failed to generate report. Make sure backend is running and template exists.');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Standard System Reports</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}>
        {/* Dummy BIRT Report */}
        <div style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ padding: '0.75rem', backgroundColor: '#EFF6FF', color: 'var(--primary)', borderRadius: 'var(--radius-md)' }}>
              <FileText size={24} />
            </div>
            <div>
              <h3 style={{ fontWeight: 600 }}>System Test Report</h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Validates BIRT runtime and PDF generation.</p>
            </div>
          </div>
          <button 
            onClick={() => handleDownloadReport('test_report')}
            disabled={downloading}
            style={{ 
              marginTop: 'auto', 
              padding: '0.5rem', 
              backgroundColor: 'var(--background)', 
              border: '1px solid var(--border)', 
              borderRadius: 'var(--radius-md)', 
              fontWeight: 500,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              cursor: downloading ? 'not-allowed' : 'pointer'
            }}
          >
            {downloading ? <Loader2 size={18} className="spin" /> : <Download size={18} />}
            Download PDF
          </button>
        </div>

        {/* Employee Roster */}
        <div style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ padding: '0.75rem', backgroundColor: '#EFF6FF', color: 'var(--primary)', borderRadius: 'var(--radius-md)' }}>
              <FileText size={24} />
            </div>
            <div>
              <h3 style={{ fontWeight: 600 }}>Employee Roster</h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Complete list of active employees by department.</p>
            </div>
          </div>
          <button 
            onClick={() => handleDownloadReport('employee_roster')}
            style={{ 
              marginTop: 'auto', 
              padding: '0.5rem', 
              backgroundColor: 'var(--background)', 
              border: '1px solid var(--border)', 
              borderRadius: 'var(--radius-md)', 
              fontWeight: 500,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem'
            }}
          >
            <Download size={18} />
            Download PDF
          </button>
        </div>
      </div>
      
      {/* Add spin animation to global styles via inline style tag for convenience */}
      <style>
        {`
          @keyframes spin { 100% { transform: rotate(360deg); } }
          .spin { animation: spin 1s linear infinite; }
        `}
      </style>
    </div>
  );
};

export default ReportsDashboard;
