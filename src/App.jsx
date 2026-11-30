import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/Navbar';
import RoleSwitcher from './components/RoleSwitcher';
import RoleGatekeeper from './components/RoleGatekeeper';
import Toast from './components/Toast';
import AICampusBot from './components/AICampusBot';
import SuperAdminView from './views/SuperAdminView';
import CollegeAdminView from './views/CollegeAdminView';
import FacultyView from './views/FacultyView';
import StudentView from './views/StudentView';
import ParentView from './views/ParentView';

function DashboardContent() {
  const { currentRole } = useApp();

  return (
    <div className="min-h-screen bg-[#f6f8fb] bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] flex flex-col">
      {/* 1-Click Role Switcher for seamless presentations and testing */}
      <RoleSwitcher />

      {/* Main Global Navigation */}
      <Navbar />

      {/* Main Content Area with Strict Institutional Role Gatekeeper */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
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

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200/80 py-5 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p className="font-medium text-slate-700">Campus One OS — Higher Education Management Platform</p>
          <p className="text-slate-400">Multi-Tenant Architecture • React, Python Flask & MySQL</p>
        </div>
      </footer>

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
