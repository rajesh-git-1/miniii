import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MasterLandingPage from './pages/MasterLandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardLayout from './layouts/DashboardLayout';
import StudentDashboard from './pages/StudentDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import AdminDashboard from './pages/AdminDashboard';
import PrincipalDashboard from './pages/PrincipalDashboard';
import UserProfile from './pages/UserProfile';

function App() {
    return (
        <Router>
            <Routes>
                {/* Public Routes */}
                <Route path="/" element={<MasterLandingPage />} />
                <Route path="/school/:schoolCode/login" element={<LoginPage />} />
                <Route path="/school/:schoolCode/register" element={<RegisterPage />} />

                {/* Protected Dashboard Routes structured with Layout */}
                <Route path="/" element={<DashboardLayout />}>
                    {/* Profile Route */}
                    <Route path="profile" element={<UserProfile />} />

                    {/* Role Specific Dashboards */}
                    <Route path="dashboard/student" element={<StudentDashboard />} />
                    <Route path="dashboard/teacher" element={<TeacherDashboard />} />

                    <Route path="dashboard/admin" element={<AdminDashboard />} />
                    <Route path="dashboard/admin/registrations" element={<AdminDashboard />} />

                    <Route path="dashboard/principal" element={<PrincipalDashboard />} />
                </Route>

                {/* Catch-all redirect */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </Router>
    );
}

export default App;
