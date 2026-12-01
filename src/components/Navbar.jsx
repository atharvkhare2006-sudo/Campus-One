import React from 'react';
import { useApp } from '../context/AppContext';
import {
  GraduationCap,
  Building2,
  Bell,
  Sparkles,
  Shield,
  UserCheck,
  RotateCcw,
  Users,
  Lock,
  ShieldCheck
} from 'lucide-react';
import InstitutionalLoginModal from './modals/InstitutionalLoginModal';

export default function Navbar() {
  const {
    currentRole,
    currentCollege,
    colleges,
    resetDemoData,
    authenticatedSessions,
    logoutRole,
    signOutToLogin,
    loginModalConfig,
    closeLoginModal
  } = useApp();

  const activeCollege = authenticatedSessions?.college_admin || currentCollege;
  const activeFaculty = authenticatedSessions?.faculty;
  const activeStudent = authenticatedSessions?.student;
  const activeParent = authenticatedSessions?.parent;

  const roleConfigs = {
    super_admin: {
      label: 'Super Admin',
      badge: 'bg-indigo-600 text-white',
      desc: 'SaaS Platform Owner',
      icon: <Shield className="w-4 h-4" />
    },
    college_admin: {
      label: 'College Admin',
      badge: 'bg-blue-600 text-white',
      desc: activeCollege ? `${activeCollege.name} (${activeCollege.code})` : 'College Administration',
      icon: <Building2 className="w-4 h-4" />
    },
    faculty: {
      label: 'Faculty',
      badge: 'bg-purple-600 text-white',
      desc: activeFaculty ? `${activeFaculty.name} (${activeFaculty.department})` : 'Faculty Portal',
      icon: <GraduationCap className="w-4 h-4" />
    },
    student: {
      label: 'Student',
      badge: 'bg-emerald-600 text-white',
      desc: activeStudent ? `${activeStudent.name} (Roll: ${activeStudent.enrollmentNo})` : 'Student Portal',
      icon: <UserCheck className="w-4 h-4" />
    },
    parent: {
      label: 'Parent Admin',
      badge: 'bg-amber-600 text-white',
      desc: activeParent?.ward ? `Ward: ${activeParent.ward.name} (${activeParent.ward.enrollmentNo})` : 'Parent Portal',
      icon: <Users className="w-4 h-4" />
    }
  };

  const activeRole = roleConfigs[currentRole] || roleConfigs.super_admin;
  const activeSession = authenticatedSessions ? authenticatedSessions[currentRole] : null;

  return (
    <header className="sticky top-0 z-30 bg-[#F4F6F5]/85 backdrop-blur-md border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-[#0E2821] text-[#8BE0BA] flex items-center justify-center shadow-sm shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="shrink-0">
              <div className="flex items-center gap-1.5 whitespace-nowrap">
                <span className="text-lg font-bold tracking-tight text-[#0E2821]">
                  Campus One
                </span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-[#D8F3E5] text-[#0E2821] uppercase tracking-wide">
                  OS
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-normal hidden sm:block whitespace-nowrap">
                All-in-One Higher Ed & Campus Operating System
              </p>
            </div>
          </div>

          {/* Right Action Items */}
          <div className="flex items-center gap-2.5">
            {/* Live API Status Indicator */}
            <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#D8F3E5]/80 text-[#0E2821] border border-[#34A87C]/25 text-[11px] font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#34A87C]"></span>
              <span>API Online</span>
            </div>

            {/* Quick Reset State button */}
            <button
              onClick={resetDemoData}
              title="Reset State to Defaults"
              className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors hidden xl:flex items-center gap-1.5 text-xs font-medium btn-press"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset State</span>
            </button>

            {/* Notification Bell */}
            <div className="relative">
              <button
                className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors relative"
                title="Circulars & Notifications"
                aria-label="Circulars and Notifications"
              >
                <Bell className="w-4.5 h-4.5" />
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-rose-500 ring-2 ring-white" />
              </button>
            </div>

            {/* Lock / Sign Out Action for Active Role */}
            {currentRole === 'super_admin' ? (
              <button
                onClick={signOutToLogin}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-rose-50 hover:text-rose-600 text-slate-600 text-xs font-semibold transition-all duration-200 border border-slate-200 btn-press"
                title="Sign out to Login Page"
              >
                <Lock className="w-3 h-3" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            ) : activeSession && (
              <div className="flex items-center gap-1.5">
                <div className="hidden md:flex items-center gap-1 px-2.5 py-1 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-bold">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="truncate max-w-[130px]">
                    {activeSession.name || activeSession.enrollmentNo || activeSession.loginId || 'Verified'}
                  </span>
                </div>
                <button
                  onClick={() => logoutRole(currentRole)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-rose-50 hover:text-rose-600 text-slate-600 text-xs font-semibold transition-all duration-200 border border-slate-200 btn-press"
                  title="Sign out to Login Page"
                >
                  <Lock className="w-3 h-3" />
                  <span className="hidden sm:inline">Sign Out</span>
                </button>
              </div>
            )}

            {/* Active Role Card & Dropdown Switcher */}
            <div className="flex items-center pl-2 border-l border-slate-200">
              <div className="flex items-center gap-2.5">
                <div className="text-right hidden sm:block">
                  <div className="flex items-center justify-end gap-1.5">
                    <span className="text-xs font-bold text-slate-800">{activeRole.label}</span>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${activeRole.badge}`}>
                      {currentRole === 'super_admin' || activeSession ? 'Live' : 'Locked'}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 truncate max-w-[180px]">
                    {activeRole.desc}
                  </p>
                </div>
                <div className="w-9 h-9 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 shadow-inner">
                  {activeRole.icon}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <InstitutionalLoginModal
        isOpen={loginModalConfig.isOpen}
        onClose={closeLoginModal}
      />
    </header>
  );
}
