import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AdminLogin from './pages/Admin/AdminLogin';
import AdminLayout from './pages/Admin/AdminLayout';
import CompanyRecruitersPage from './pages/Admin/CompanyRecruitersPage';
import FreelanceRecruitersPage from './pages/Admin/FreelanceRecruitersPage';
import CandidatesPage from './pages/Admin/CandidatesPage';
import PartnersPage from './pages/Admin/PartnersPage';

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Redirect base root to admin login */}
        <Route path="/" element={<Navigate to="/admin/login" replace />} />
        
        {/* Admin Portal Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        
        {/* Shared Layout Dashboard Routes */}
        <Route element={<AdminLayout />}>
          <Route path="/admin/dashboard" element={<Navigate to="/admin/company-recruiters" replace />} />
          <Route path="/admin/company-recruiters" element={<CompanyRecruitersPage />} />
          <Route path="/admin/freelance-recruiters" element={<FreelanceRecruitersPage />} />
          <Route path="/admin/candidates" element={<CandidatesPage />} />
          <Route path="/admin/partners" element={<PartnersPage />} />
        </Route>
        
        {/* Fallback to login screen */}
        <Route path="*" element={<Navigate to="/admin/login" replace />} />
      </Routes>
    </Router>
  );
}
