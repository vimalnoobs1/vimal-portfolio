import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { SiteDataProvider } from './context/SiteDataContext';

import PublicLayout from './components/PublicLayout';
import AdminLayout from './components/AdminLayout';
import ProtectedRoute from './components/ProtectedRoute';

import HomePage from './pages/HomePage';
import FounderPage from './pages/FounderPage';
import FounderJourneyPage from './pages/FounderJourneyPage';
import FounderEducationPage from './pages/FounderEducationPage';
import FounderCompanyPage from './pages/FounderCompanyPage';
import ContactPage from './pages/ContactPage';
import { BlogPage, ResumePage } from './pages/OptionalPages';

import TechnicalPage from './pages/TechnicalPage';
import TechnicalSkillsPage from './pages/TechnicalSkillsPage';
import TechnicalToolsPage from './pages/TechnicalToolsPage';
import TechnicalProjectsPage from './pages/TechnicalProjectsPage';
import TechnicalLabsPage from './pages/TechnicalLabsPage';
import TechnicalResearchPage from './pages/TechnicalResearchPage';

import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminFounderPage from './pages/admin/AdminFounderPage';
import AdminCompanyPage from './pages/admin/AdminCompanyPage';
import AdminTechnicalPage from './pages/admin/AdminTechnicalPage';
import AdminSkillsPage from './pages/admin/AdminSkillsPage';
import AdminToolsPage from './pages/admin/AdminToolsPage';
import AdminProjectsPage from './pages/admin/AdminProjectsPage';
import AdminLabsCounterPage from './pages/admin/AdminLabsCounterPage';
import AdminResearchPage from './pages/admin/AdminResearchPage';
import AdminGithubPage from './pages/admin/AdminGithubPage';
import AdminEnquiriesPage from './pages/admin/AdminEnquiriesPage';
import AdminSettingsPage from './pages/admin/AdminSettingsPage';
import AdminTemplatesPage from './pages/admin/AdminTemplatesPage';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <SiteDataProvider>
          <Routes>
            {/* Corporate / Founder Theme */}
            <Route element={<PublicLayout theme="corporate" />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/founder" element={<FounderPage />} />
              <Route path="/founder/journey" element={<FounderJourneyPage />} />
              <Route path="/founder/education" element={<FounderEducationPage />} />
              <Route path="/founder/company" element={<FounderCompanyPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/resume" element={<ResumePage />} />
            </Route>

            {/* Dark Engineering / Offensive Security Theme */}
            <Route element={<PublicLayout theme="technical" />}>
              <Route path="/technical" element={<TechnicalPage />} />
              <Route path="/technical/skills" element={<TechnicalSkillsPage />} />
              <Route path="/technical/tools" element={<TechnicalToolsPage />} />
              <Route path="/technical/projects" element={<TechnicalProjectsPage />} />
              <Route path="/technical/labs" element={<TechnicalLabsPage />} />
              <Route path="/technical/research" element={<TechnicalResearchPage />} />
            </Route>

            {/* Admin Auth */}
            <Route path="/admin/login" element={<AdminLoginPage />} />

            {/* Protected Admin CMS */}
            <Route element={<ProtectedRoute />}>
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<Navigate to="/admin/dashboard" replace />} />
                <Route path="dashboard" element={<AdminDashboardPage />} />
                <Route path="founder" element={<AdminFounderPage />} />
                <Route path="company" element={<AdminCompanyPage />} />
                <Route path="technical" element={<AdminTechnicalPage />} />
                <Route path="skills" element={<AdminSkillsPage />} />
                <Route path="tools" element={<AdminToolsPage />} />
                <Route path="projects" element={<AdminProjectsPage />} />
                <Route path="labs-counter" element={<AdminLabsCounterPage />} />
                <Route path="research" element={<AdminResearchPage />} />
                <Route path="github" element={<AdminGithubPage />} />
                <Route path="enquiries" element={<AdminEnquiriesPage />} />
                <Route path="templates" element={<AdminTemplatesPage />} />
                <Route path="settings" element={<AdminSettingsPage />} />
              </Route>
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </SiteDataProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
