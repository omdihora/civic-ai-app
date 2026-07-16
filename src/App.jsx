import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/common/ProtectedRoute';

// Pages
import LandingPage from './pages/Landing/LandingPage';
import LoginPage from './pages/Auth/LoginPage';
import RegisterPage from './pages/Auth/RegisterPage';
import ForgotPasswordPage from './pages/Auth/ForgotPasswordPage';
import CitizenDashboard from './pages/Citizen/CitizenDashboard';
import CitizenProfile from './pages/Citizen/CitizenProfile';
import CitizenComplaints from './pages/Citizen/CitizenComplaints';
import OfficerDashboard from './pages/Officer/OfficerDashboard';
import OfficerComplaintManager from './pages/Officer/OfficerComplaintManager';
import AdminDashboard from './pages/Admin/AdminDashboard';
import PredictiveGovernance from './pages/Admin/PredictiveGovernance';
import ReportIssuePage from './pages/Complaints/ReportIssuePage';
import ComplaintTrackingPage from './pages/Complaints/ComplaintTrackingPage';
import ComplaintDetailPage from './pages/Complaints/ComplaintDetailPage';
import NotificationsCenter from './pages/Shared/NotificationsCenter';
import AIChatbot from './components/ai/AIChatbot';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/report" element={<ReportIssuePage />} />
          <Route path="/track" element={<ComplaintTrackingPage />} />
          <Route path="/complaint/:id" element={<ComplaintDetailPage />} />

          {/* Citizen */}
          <Route path="/dashboard" element={<ProtectedRoute roles={['citizen']}><CitizenDashboard /></ProtectedRoute>} />
          <Route path="/my-complaints" element={<ProtectedRoute roles={['citizen']}><CitizenComplaints /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><CitizenProfile /></ProtectedRoute>} />
          <Route path="/notifications" element={<ProtectedRoute><NotificationsCenter /></ProtectedRoute>} />

          {/* Officer */}
          <Route path="/officer" element={<ProtectedRoute roles={['officer']}><OfficerDashboard /></ProtectedRoute>} />
          <Route path="/officer/complaints" element={<ProtectedRoute roles={['officer']}><OfficerComplaintManager /></ProtectedRoute>} />
          <Route path="/officer/map" element={<ProtectedRoute roles={['officer']}><OfficerDashboard /></ProtectedRoute>} />

          {/* Admin */}
          <Route path="/admin" element={<ProtectedRoute roles={['admin', 'superadmin']}><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/complaints" element={<ProtectedRoute roles={['admin', 'superadmin']}><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/predictions" element={<ProtectedRoute roles={['admin', 'superadmin']}><PredictiveGovernance /></ProtectedRoute>} />
          <Route path="/admin/analytics" element={<ProtectedRoute roles={['admin', 'superadmin']}><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/users" element={<ProtectedRoute roles={['admin', 'superadmin']}><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/departments" element={<ProtectedRoute roles={['admin', 'superadmin']}><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/settings" element={<ProtectedRoute roles={['admin', 'superadmin']}><AdminDashboard /></ProtectedRoute>} />

          {/* Catch all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <AIChatbot />
      </AuthProvider>
    </BrowserRouter>
  );
}
