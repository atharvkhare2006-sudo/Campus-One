import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/Navbar';
import RoleSwitcher from './components/RoleSwitcher';
import RoleGatekeeper from './components/RoleGatekeeper';
import Toast from './components/Toast';
import AICampusBot from './components/AICampusBot';
import LoginLandingPage from './components/LoginLandingPage';
import SuperAdminView from './views/SuperAdminView';
import CollegeAdminView from './views/CollegeAdminView';
import FacultyView from './views/FacultyView';
import StudentView from './views/StudentView';
import ParentView from './views/ParentView';

function DashboardContent() {
  const { currentRole, isLoggedIn } = useApp();

  if (!isLoggedIn) {
    return (
      <>
        <LoginLandingPage />
        <Toast />
      </>
    );
  }

  return (
    <div className="min-h-screen v22-canvas flex flex-col lg:flex-row">
      {/* Floating Forest-Green Icon Rail (Left on Desktop, Top Pill on Mobile) */}
      <RoleSwitcher />

      {/* Main Content Shell */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Global Top Header */}
        <Navbar />

        {/* Main Bento Workspace */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-5">
          {currentRole === 'super_admin' && <SuperAdminView />}

          {currentRole === 'college_admin' && (
            <RoleGatekeeper role="college_admin" roleTitle="College Admin">
              <CollegeAdminView />
            </RoleGatekeeper>
          )}

          {currentRole === 'faculty' && (
            <RoleGatekeeper role="faculty" roleTitle="Faculty">
              <FacultyView />
            </RoleGatekeeper>
          )}

          {currentRole === 'student' && (
            <RoleGatekeeper role="student" roleTitle="Student">
              <StudentView />
            </RoleGatekeeper>
          )}

          {currentRole === 'parent' && (
            <RoleGatekeeper role="parent" roleTitle="Parent & Guardian">
              <ParentView />
            </RoleGatekeeper>
          )}
        </main>

        {/* Minimal Footer */}
        <footer className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-5 mt-6 border-t border-slate-200/70 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p className="font-medium text-[#0E2821]">Campus One OS — Higher Education & Campus Operating System</p>
          <p className="text-slate-400">Multi-Tenant Architecture • React, Python Flask & MySQL</p>
        </footer>
      </div>

      {/* Floating 24/7 Campus AI Chatbot */}
      <AICampusBot />

      {/* Floating Alerts & Toast */}
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <DashboardContent />
    </AppProvider>
  );
}
