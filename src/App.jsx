import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useAppContext } from './context/AppContext';
import { Layout } from './components/Layout/Layout';

import Login from './pages/Login';
import Signup from './pages/Signup';
import StudentDashboard from './pages/StudentDashboard';
import CourseList from './pages/CourseList';
import CourseDetail from './pages/CourseDetail';

import AdminDashboard from './pages/AdminDashboard';
import DSLRules from './pages/DSLRules';
import EventLogs from './pages/EventLogs';
import StaffCourseDetail from './pages/StaffCourseDetail';
import AnalyticsDashboard from './pages/AnalyticsDashboard';
import ProjectManagement from './pages/ProjectManagement';
import CourseManager from './pages/CourseManager';

const ProtectedRoute = ({ children, requireRole }) => {
  const { user } = useAppContext();
  if (!user) return <Navigate to="/login" />;
  if (requireRole && requireRole === 'Admin' && user.role !== 'Admin' && user.role !== 'Staff') {
    return <Navigate to="/dashboard" />;
  }
  if (requireRole && requireRole === 'Student' && user.role !== 'Student') {
    return <Navigate to="/admin" />;
  }
  return children;
};

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/" element={<Navigate to="/login" replace />} />
      
      <Route element={<Layout />}>
        {/* Student Routes */}
        <Route path="/dashboard" element={<ProtectedRoute requireRole="Student"><StudentDashboard /></ProtectedRoute>} />
        <Route path="/courses" element={<ProtectedRoute requireRole="Student"><CourseList /></ProtectedRoute>} />
        <Route path="/courses/:id" element={<ProtectedRoute requireRole="Student"><CourseDetail /></ProtectedRoute>} />

        {/* Admin Routes */}
        <Route path="/admin" element={<ProtectedRoute requireRole="Admin"><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/analytics" element={<ProtectedRoute requireRole="Admin"><AnalyticsDashboard /></ProtectedRoute>} />
        <Route path="/admin/course-details/:courseId" element={<ProtectedRoute requireRole="Admin"><StaffCourseDetail /></ProtectedRoute>} />
        <Route path="/admin/courses/:subjectId" element={<ProtectedRoute requireRole="Admin"><CourseManager /></ProtectedRoute>} />
        <Route path="/admin/rules" element={<ProtectedRoute requireRole="Admin"><DSLRules /></ProtectedRoute>} />
        <Route path="/admin/logs" element={<ProtectedRoute requireRole="Admin"><EventLogs /></ProtectedRoute>} />
        <Route path="/admin/project" element={<ProtectedRoute requireRole="Admin"><ProjectManagement /></ProtectedRoute>} />
      </Route>
    </Routes>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppRoutes />
      </AppProvider>
    </BrowserRouter>
  );
}
