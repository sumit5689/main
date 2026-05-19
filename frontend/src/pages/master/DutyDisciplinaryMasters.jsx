import React from 'react';
import GenericMasterCRUD from '../../components/common/GenericMasterCRUD';

const DutyDisciplinaryMasters = () => {
  
  const shiftFields = [
    { name: 'shiftName', label: 'Shift Name', required: true },
    { name: 'startTime', label: 'Start Time', type: 'time', required: true },
    { name: 'endTime', label: 'End Time', type: 'time', required: true },
    { name: 'isActive', label: 'Is Active', type: 'checkbox' }
  ];

  const reasonFields = [
    { name: 'reasonCode', label: 'Reason Code', required: true },
    { name: 'reasonText', label: 'Description', required: true },
    { name: 'category', label: 'Category', type: 'select', options: [{label: 'Duty', value: 'Duty'}, {label: 'Leave', value: 'Leave'}, {label: 'Other', value: 'Other'}], required: true }
  ];

  const complaintCatFields = [
    { name: 'categoryCode', label: 'Category Code', required: true },
    { name: 'categoryName', label: 'Category Name', required: true },
    { name: 'severity', label: 'Severity Level', type: 'select', options: [{label: 'Low', value: 'Low'}, {label: 'Medium', value: 'Medium'}, {label: 'High', value: 'High'}], required: true }
  ];

  return (
    <div>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '2rem' }}>Duty & Disciplinary Masters</h2>
      
      <GenericMasterCRUD 
        title="Shift Master" 
        description="Define daily working hours and timings."
        endpoint="/generic-master?type=shift"
        fields={shiftFields}
      />

      <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '3rem 0' }} />

      <GenericMasterCRUD 
        title="Reason Master" 
        description="System codes for various leave and duty actions."
        endpoint="/generic-master?type=reason"
        fields={reasonFields}
      />

      <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '3rem 0' }} />

      <GenericMasterCRUD 
        title="Complaint Category" 
        description="Categorize employee grievance and disciplinary complaints."
        endpoint="/generic-master?type=complaint-category"
        fields={complaintCatFields}
      />
    </div>
  );
};

export default DutyDisciplinaryMasters;
