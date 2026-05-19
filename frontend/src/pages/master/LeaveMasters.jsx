import React from 'react';
import GenericMasterCRUD from '../../components/common/GenericMasterCRUD';

const LeaveMasters = () => {
  
  const holidayFields = [
    { name: 'holidayName', label: 'Holiday Name', required: true },
    { name: 'holidayDate', label: 'Date', type: 'date', required: true },
    { name: 'holidayType', label: 'Type', type: 'select', options: [{label: 'Public', value: 'Public'}, {label: 'Restricted', value: 'Restricted'}], required: true },
    { name: 'isActive', label: 'Is Active', type: 'checkbox' }
  ];

  const leaveClubTypeFields = [
    { name: 'clubCode', label: 'Club Code', required: true },
    { name: 'clubName', label: 'Club Name', required: true },
    { name: 'description', label: 'Description', fullWidth: true },
    { name: 'isActive', label: 'Is Active', type: 'checkbox' }
  ];

  const leaveConfigFields = [
    { name: 'leaveType', label: 'Leave Type', required: true },
    { name: 'maxCarryForward', label: 'Max Carry Forward', type: 'number', required: true },
    { name: 'encashable', label: 'Is Encashable', type: 'checkbox' },
    { name: 'isActive', label: 'Is Active', type: 'checkbox' }
  ];

  return (
    <div>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '2rem' }}>Leave Management Masters</h2>
      
      <GenericMasterCRUD 
        title="Holiday Master" 
        description="Configure public and restricted holidays."
        endpoint="/generic-master?type=holiday"
        fields={holidayFields}
      />

      <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '3rem 0' }} />

      <GenericMasterCRUD 
        title="Leave Club Type Master" 
        description="Define leave club groupings for rules."
        endpoint="/generic-master?type=leave-club"
        fields={leaveClubTypeFields}
      />

      <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '3rem 0' }} />

      <GenericMasterCRUD 
        title="Leave Configuration Master" 
        description="Configure specific rules for carry-forwards and encashments."
        endpoint="/generic-master?type=leave-config"
        fields={leaveConfigFields}
      />
    </div>
  );
};

export default LeaveMasters;
