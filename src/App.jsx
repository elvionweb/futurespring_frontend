import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

// Layouts
import MainLayout from './layouts/MainLayout';
import AuthLayout from './layouts/AuthLayout';
import DashboardLayout from './layouts/DashboardLayout';

// Core Components
import ProtectedRoute from './components/ProtectedRoute';
import DashboardRedirect from './components/DashboardRedirect';

// Public Pages
import Home from './pages/Home';
import About from './pages/About';
import Academics from './pages/Academics';
import Admissions from './pages/Admissions';
import Events from './pages/Events';
import Contact from './pages/Contact';

// Auth Pages
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';

// --- ADMIN DASHBOARD ---
import AdminDashboard from './dashboards/admin/AdminDashboard';
import UserManagement from './dashboards/admin/UserManagement';
import StudentManagement from './dashboards/admin/StudentManagement';
import FeeManagement from './dashboards/admin/FeeManagement';
import Payroll from './dashboards/admin/Payroll';
import EventManagement from './dashboards/admin/EventManagement';
import TotalStudents from './dashboards/admin/TotalStudents';

// --- TEACHER DASHBOARD ---
import TeacherDashboard from './dashboards/teacher/TeacherDashboard';
import AttendanceMarking from './dashboards/teacher/AttendanceMarking';
import EnterGrades from './dashboards/teacher/EnterGrades';
import PsychomotorAssessment from './dashboards/teacher/PsychomotorAssessment';
import Timetable from './dashboards/teacher/Timetable';
import MaterialUpload from './dashboards/teacher/MaterialUpload';

// --- STUDENT DASHBOARD ---
import StudentDashboard from './dashboards/student/StudentDashboard';
import MyGrades from './dashboards/student/MyGrades';
import ReportCardView from './dashboards/student/ReportCardView';
import MyAttendance from './dashboards/student/MyAttendance';
import MyFees from './dashboards/student/MyFees';
import Materials from './dashboards/student/Materials';

// --- PARENT DASHBOARD ---
import ParentDashboard from './dashboards/parent/ParentDashboard';
import ChildPerformance from './dashboards/parent/ChildPerformance';
import FeePaymentUI from './dashboards/parent/FeePaymentUI';
import ScrollToTop from './components/ScrollToTop';

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="academics" element={<Academics />} />
            <Route path="admissions" element={<Admissions />} />
            <Route path="events" element={<Events />} />
            <Route path="contact" element={<Contact />} />
          </Route>

          {/* Auth Routes */}
          <Route path="/" element={<AuthLayout />}>
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
            <Route path="forgot-password" element={<ForgotPassword />} />
            <Route path="reset-password/:resettoken" element={<ResetPassword />} />
          </Route>

          {/* Core Dashboard Entry - Auto Redirection Component */}
          <Route path="/dashboard" element={<ProtectedRoute />}>
             <Route index element={<DashboardRedirect />} />
          </Route>

          {/* Protected Admin Routes */}
          <Route path="/dashboard/admin" element={<ProtectedRoute allowedRoles={['Admin']} />}>
            <Route element={<DashboardLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="users" element={<UserManagement />} />
              <Route path="students" element={<StudentManagement />} />
              <Route path="fees" element={<FeeManagement />} />
              <Route path="payroll" element={<Payroll />} />
              <Route path="events" element={<EventManagement />} />
              <Route path="totalstudents" element={<TotalStudents />} />
            </Route>
          </Route>

          {/* Protected Teacher Routes */}
          <Route path="/dashboard/teacher" element={<ProtectedRoute allowedRoles={['Teacher']} />}>
            <Route element={<DashboardLayout />}>
              <Route index element={<TeacherDashboard />} />
              <Route path="attendance" element={<AttendanceMarking />} />
              <Route path="grades" element={<EnterGrades />} />
              <Route path="psychomotor-grades" element={<PsychomotorAssessment />} />
              <Route path="timetable" element={<Timetable />} />
              <Route path="materials" element={<MaterialUpload />} />
            </Route>
          </Route>

          {/* Protected Student Routes */}
          <Route path="/dashboard/student" element={<ProtectedRoute allowedRoles={['Student']} />}>
            <Route element={<DashboardLayout />}>
            <Route index element={<StudentDashboard />} />
            <Route path="grades" element={<MyGrades />} />
            <Route path="report-card" element={<ReportCardView />} />
            <Route path="attendance" element={<MyAttendance />} />
            <Route path="fees" element={<MyFees />} />
            <Route path="materials" element={<Materials />} />
            </Route>
          </Route>

          {/* Protected Parent Routes */}
          <Route path="/dashboard/parent" element={<ProtectedRoute allowedRoles={['Parent']} />}>
            <Route element={<DashboardLayout />}>
              <Route index element={<ParentDashboard />} />
              <Route path="performance" element={<ChildPerformance />} />
              <Route path="fees" element={<FeePaymentUI />} />
            </Route>
          </Route>

          {/* Fallback 404 handler mapping to Home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;
