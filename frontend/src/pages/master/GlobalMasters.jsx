import React from 'react';
import GenericMasterCRUD from '../../components/common/GenericMasterCRUD';

const GlobalMasters = () => {
  
  const personalRecordFields = [
    { name: 'recordType', label: 'Record Type', required: true, placeholder: 'e.g. Qualification, Experience' },
    { name: 'mandatory', label: 'Is Mandatory', type: 'checkbox' },
    { name: 'description', label: 'Description', fullWidth: true }
  ];

  const systemDataFields = [
    { name: 'configKey', label: 'Configuration Key', required: true, placeholder: 'e.g. MAX_LOGIN_ATTEMPTS' },
    { name: 'configValue', label: 'Configuration Value', required: true },
    { name: 'description', label: 'Description', fullWidth: true }
  ];

  const transferReasonFields = [
    { name: 'reasonCode', label: 'Reason Code', required: true },
    { name: 'reasonName', label: 'Reason Name', required: true },
    { name: 'isActive', label: 'Is Active', type: 'checkbox' }
  ];

  const transportationClassFields = [
    { name: 'className', label: 'Class Name', required: true, placeholder: 'e.g. Economy Class, First AC' },
    { name: 'fareLimit', label: 'Fare Reimbursement Limit (INR)', type: 'number', required: true },
    { name: 'isActive', label: 'Is Active', type: 'checkbox' }
  ];

  const measuringUnitFields = [
    { name: 'unitCode', label: 'Unit Code', required: true, placeholder: 'e.g. KG, PCS, M' },
    { name: 'unitName', label: 'Unit Name', required: true },
    { name: 'isActive', label: 'Is Active', type: 'checkbox' }
  ];

  const modeTransportationFields = [
    { name: 'modeName', label: 'Mode Name', required: true, placeholder: 'e.g. Air, Rail, Road' },
    { name: 'isActive', label: 'Is Active', type: 'checkbox' }
  ];

  const orderSubjectFields = [
    { name: 'subjectCode', label: 'Subject Code', required: true },
    { name: 'subjectText', label: 'Order Subject Text', required: true, fullWidth: true }
  ];

  return (
    <div style={{ maxHeight: '80vh', overflowY: 'auto', paddingRight: '1rem' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '2rem' }}>Global & Core Masters</h2>
      
      <GenericMasterCRUD 
        title="Personal Record Master" 
        description="Configure mandatory and optional employee personal document formats."
        endpoint="/generic-master?type=personal-record"
        fields={personalRecordFields}
      />

      <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '3rem 0' }} />

      <GenericMasterCRUD 
        title="System Data Master" 
        description="System-wide global key-value configuration variables."
        endpoint="/generic-master?type=system-data"
        fields={systemDataFields}
      />

      <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '3rem 0' }} />

      <GenericMasterCRUD 
        title="Transfer Reason Master" 
        description="System codes for employee transfers."
        endpoint="/generic-master?type=transfer-reason"
        fields={transferReasonFields}
      />

      <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '3rem 0' }} />

      <GenericMasterCRUD 
        title="Class of Transportation Master" 
        description="Configure allowable travel ticket classes and reimbursement caps."
        endpoint="/generic-master?type=class-transportation"
        fields={transportationClassFields}
      />

      <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '3rem 0' }} />

      <GenericMasterCRUD 
        title="Measuring Unit Master" 
        description="Configure standardized units for assets and billing."
        endpoint="/generic-master?type=measuring-unit"
        fields={measuringUnitFields}
      />

      <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '3rem 0' }} />

      <GenericMasterCRUD 
        title="Mode of Transportation Master" 
        description="Define authorized modes of travel for official duties."
        endpoint="/generic-master?type=mode-transportation"
        fields={modeTransportationFields}
      />

      <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '3rem 0' }} />

      <GenericMasterCRUD 
        title="Order Subject Master" 
        description="Define subjects for formal office orders (e.g. Promotion, Transfer)."
        endpoint="/generic-master?type=order-subject"
        fields={orderSubjectFields}
      />
    </div>
  );
};

export default GlobalMasters;
