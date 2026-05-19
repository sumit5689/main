import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './auth/AuthContext';
import RequireAuth from './auth/RequireAuth';
import MainLayout from './components/layout/MainLayout';
import Dashboard from './pages/dashboard/Dashboard';
import MasterSetupLayout from './pages/master/MasterSetupLayout';
import RoleMaster from './pages/master/RoleMaster';
import OrganogramMaster from './pages/master/OrganogramMaster';
import ProcessMaster from './pages/master/ProcessMaster';
import PersonalRecordsLayout from './pages/personal-records/PersonalRecordsLayout';
import HrDesk from './pages/personal-records/HrDesk';
import EmployeeRegistration from './pages/personal-records/EmployeeRegistration';
import EmployeeDesk from './pages/personal-records/EmployeeDesk';
import DeskValidation from './pages/personal-records/DeskValidation';
import AttendanceLeaveLayout from './pages/attendance-leave/AttendanceLeaveLayout';
import AttendanceDashboard from './pages/attendance-leave/AttendanceDashboard';
import LeaveRequestForm from './pages/attendance-leave/LeaveRequestForm';
import LeaveDesk from './pages/attendance-leave/LeaveDesk';
import LifecycleLayout from './pages/lifecycle/LifecycleLayout';
import PerformanceAppraisalForm from './pages/lifecycle/PerformanceAppraisalForm';
import SuspensionManagement from './pages/lifecycle/SuspensionManagement';
import PromotionOrders from './pages/lifecycle/PromotionOrders';
import ReportsLayout from './pages/reports/ReportsLayout';
import ReportsDashboard from './pages/reports/ReportsDashboard';
import TransfersLayout from './pages/transfers/TransfersLayout';
import TransferRequestForm from './pages/transfers/TransferRequestForm';
import TransferApprovals from './pages/transfers/TransferApprovals';
import LeaveMasters from './pages/master/LeaveMasters';
import DutyDisciplinaryMasters from './pages/master/DutyDisciplinaryMasters';
import GlobalMasters from './pages/master/GlobalMasters';
import DemographicsReport from './pages/reports/DemographicsReport';
import AttendanceLeaveReport from './pages/reports/AttendanceLeaveReport';
import CustomAnalytics from './pages/reports/CustomAnalytics';
import StatusChange from './pages/personal-records/StatusChange';
import TransferOrders from './pages/transfers/TransferOrders';
import SalaryIncrements from './pages/lifecycle/SalaryIncrements';
import AttendanceRecords from './pages/attendance/AttendanceRecords';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <RequireAuth>
          <Routes>
            <Route path="/" element={<MainLayout />}>
              <Route index element={<Dashboard />} />
          
              {/* Personal Records Module */}
              <Route path="personal-records" element={<PersonalRecordsLayout />}>
                 <Route index element={<div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>Select an option from the left menu.</div>} />
                 <Route path="employee-desk" element={<EmployeeDesk />} />
                 <Route path="hr-desk" element={<HrDesk />} />
                 <Route path="register" element={<EmployeeRegistration />} />
                 <Route path="validation" element={<DeskValidation />} />
                  <Route path="status" element={<StatusChange />} />
              </Route>

              {/* Transfers Module */}
              <Route path="transfers" element={<TransfersLayout />}>
                 <Route index element={<div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>Select an option from the left menu.</div>} />
                 <Route path="apply" element={<TransferRequestForm />} />
                 <Route path="approvals" element={<TransferApprovals />} />
                 <Route path="orders" element={<TransferOrders />} />
              </Route>
          
              {/* Lifecycle & Performance Module */}
              <Route path="promotions" element={<LifecycleLayout />}>
                 <Route index element={<div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>Select an option from the left menu.</div>} />
                 <Route path="appraisals" element={<PerformanceAppraisalForm />} />
                 <Route path="suspensions" element={<SuspensionManagement />} />
                 <Route path="increments" element={<SalaryIncrements />} />
                 <Route path="orders" element={<PromotionOrders />} />
              </Route>
          
              {/* Attendance & Leave Module */}
              <Route path="attendance" element={<AttendanceLeaveLayout />}>
                 <Route index element={<div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>Select an option from the left menu.</div>} />
                 <Route path="my-attendance" element={<AttendanceDashboard />} />
                 <Route path="apply-leave" element={<LeaveRequestForm />} />
                 <Route path="authorizations" element={<LeaveDesk />} />
                 <Route path="records" element={<AttendanceRecords />} />
              </Route>
          
              {/* Reporting & Analytics Module */}
              <Route path="reports" element={<ReportsLayout />}>
                 <Route index element={<div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>Select an option from the left menu.</div>} />
                 <Route path="standard" element={<ReportsDashboard />} />
                 <Route path="demographics" element={<DemographicsReport />} />
                 <Route path="attendance" element={<AttendanceLeaveReport />} />
                 <Route path="analytics" element={<CustomAnalytics />} />
              </Route>
              <Route path="master" element={<MasterSetupLayout />}>
                <Route index element={<div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>Select a master module from the left menu.</div>} />
                <Route path="roles" element={<RoleMaster />} />
                <Route path="organogram" element={<OrganogramMaster />} />
                <Route path="processes" element={<ProcessMaster />} />
                <Route path="leave" element={<LeaveMasters />} />
                <Route path="duty-disciplinary" element={<DutyDisciplinaryMasters />} />
                <Route path="global" element={<GlobalMasters />} />
              </Route>
            </Route>
          </Routes>
        </RequireAuth>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
