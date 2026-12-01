import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Shield,
  Building2,
  GraduationCap,
  UserCheck,
  Users,
  Lock,
  CheckCircle2,
  RotateCcw,
  ShieldCheck,
  UserPlus,
  Sparkles,
  Upload,
  Calendar,
  BookOpen,
  Mic,
  CreditCard,
  Bell,
  Award,
  Clock,
  Send,
  LayoutDashboard
} from 'lucide-react';

export default function RoleSwitcher() {
  const {
    currentRole,
    signedInRole,
    switchRole,
    authenticatedSessions,
    resetDemoData,
    signOutToLogin,
    triggerPortalAction
  } = useApp();

  const [activeTask, setActiveTask] = useState(null);

  const roleLogos = {
    super_admin: { label: 'Super Admin', icon: <Shield className="w-5 h-5" /> },
    college_admin: { label: 'College Admin', icon: <Building2 className="w-5 h-5" /> },
    faculty: { label: 'Faculty Portal', icon: <GraduationCap className="w-5 h-5" /> },
    student: { label: 'Student Portal', icon: <UserCheck className="w-5 h-5" /> },
    parent: { label: 'Parent Portal', icon: <Users className="w-5 h-5" /> }
  };

  const portalTasks = {
    college_admin: [
      { id: 'ca_overview', label: 'Overview', icon: <Building2 className="w-5 h-5" /> },
      { id: 'ca_add_faculty', label: 'Add Faculty', icon: <UserPlus className="w-5 h-5" /> },
      { id: 'ca_fees', label: 'Fee Structure', icon: <CreditCard className="w-5 h-5" /> },
      { id: 'ca_notice', label: 'Broadcast Notice', icon: <Bell className="w-5 h-5" /> }
    ],
    faculty: [
      { id: 'fac_attendance', label: 'Take Attendance', icon: <ShieldCheck className="w-5 h-5" /> },
      { id: 'fac_enroll', label: 'Enroll Student', icon: <UserPlus className="w-5 h-5" /> },
      { id: 'fac_exam', label: 'Exam Paper Architect', icon: <Sparkles className="w-5 h-5" /> },
      { id: 'fac_upload', label: 'Upload Material', icon: <Upload className="w-5 h-5" /> },
      { id: 'fac_event', label: 'Host Event', icon: <Calendar className="w-5 h-5" /> }
    ],
    student: [
      { id: 'stu_notes', label: 'Study Notes', icon: <BookOpen className="w-5 h-5" /> },
      { id: 'stu_attendance', label: 'Live Attendance', icon: <ShieldCheck className="w-5 h-5" /> },
      { id: 'stu_viva', label: 'AI Viva Arena', icon: <Mic className="w-5 h-5" /> },
      { id: 'stu_fees', label: 'Fees & Pay', icon: <CreditCard className="w-5 h-5" /> },
      { id: 'stu_events', label: 'Events', icon: <Calendar className="w-5 h-5" /> },
      { id: 'stu_circulars', label: 'Notices', icon: <Bell className="w-5 h-5" /> }
    ],
    parent: [
      { id: 'par_overview', label: 'Overview', icon: <LayoutDashboard className="w-5 h-5" /> },
      { id: 'par_attendance', label: 'Live Attendance', icon: <ShieldCheck className="w-5 h-5" /> },
      { id: 'par_academics', label: 'Report Card', icon: <Award className="w-5 h-5" /> },
      { id: 'par_fees', label: 'Fees & Pay', icon: <CreditCard className="w-5 h-5" /> },
      { id: 'par_advisory', label: 'Career Roadmap', icon: <Sparkles className="w-5 h-5" /> },
      { id: 'par_leaves', label: 'Leaves', icon: <Clock className="w-5 h-5" /> },
      { id: 'par_mentor', label: 'Mentor Connect', icon: <Send className="w-5 h-5" /> }
    ]
  };

  const superAdminRoles = [
    { id: 'super_admin', label: 'Super Admin', icon: <Shield className="w-5 h-5" /> },
    { id: 'college_admin', label: 'College Admin', icon: <Building2 className="w-5 h-5" /> },
    { id: 'faculty', label: 'Faculty', icon: <GraduationCap className="w-5 h-5" /> },
    { id: 'student', label: 'Student', icon: <UserCheck className="w-5 h-5" /> },
    { id: 'parent', label: 'Parent Admin', icon: <Users className="w-5 h-5" /> }
  ];

  const isSuperAdminSession = !signedInRole || signedInRole === 'super_admin';
  const topLogo = roleLogos[currentRole] || roleLogos.super_admin;
  const tasksForCurrentRole = portalTasks[currentRole] || [];

  const handleTaskClick = (taskId) => {
    setActiveTask(taskId);
    triggerPortalAction(taskId);
  };

  return (
    <>
      {/* Desktop Floating Left Forest-Green Rail */}
      <aside
        className="hidden lg:flex flex-col items-center justify-between w-[76px] shrink-0 m-4 mr-0 py-5 rounded-[28px] bg-[#0E2821]/95 backdrop-blur-xl text-white v22-glass-rail sticky top-4 h-[calc(100vh-2rem)] z-40"
        aria-label="Portal Navigation Rail"
      >
        {/* Top Portal Logo (replaces // with active role's own icon; click returns to Login Page) */}
        <div className="relative group">
          <button
            onClick={signOutToLogin}
            className="w-11 h-11 rounded-2xl bg-white/10 hover:bg-[#34A87C]/30 border border-[#8BE0BA]/30 flex items-center justify-center text-[#8BE0BA] transition-colors"
            title={`${topLogo.label} • Return to Login Page`}
            aria-label={`${topLogo.label} — Return to Login Page`}
          >
            {topLogo.icon}
          </button>
          <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute left-[64px] top-1/2 -translate-y-1/2 whitespace-nowrap px-2.5 py-1 rounded-lg bg-[#0E2821] text-[#8BE0BA] text-[11px] font-semibold shadow-lg border border-[#3ee8d8]/40 z-50">
            {topLogo.label} (Sign Out)
          </span>
        </div>

        {/* Middle Rail Items: Portal Tasks (or 5-Role Overview for Super Admin) with Menu 6 Pop-Out Orb */}
        <nav className="flex flex-col items-center gap-3 w-full">
          {isSuperAdminSession && currentRole === 'super_admin'
            ? superAdminRoles.map((r) => {
                const isActive = currentRole === r.id;
                const isAuthed = r.id === 'super_admin' || Boolean(authenticatedSessions && authenticatedSessions[r.id]);
                return (
                  <div key={r.id} className="relative group w-full flex items-center justify-center">
                    <button
                      onClick={() => switchRole(r.id)}
                      className={`relative w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 ease-out ${
                        isActive
                          ? 'v22-floating-orb translate-x-7 scale-110 ring-4 ring-[#F4F6F5]'
                          : 'text-emerald-100/65 hover:text-[#0E2821] hover:bg-gradient-to-br hover:from-[#3ee8d8] hover:to-[#34A87C] hover:translate-x-7 hover:scale-110 hover:shadow-[0_0_22px_4px_rgba(62,232,216,0.55)] hover:ring-4 hover:ring-[#F4F6F5]'
                      }`}
                      title={r.label}
                      aria-label={r.label}
                    >
                      {r.icon}
                      {r.id !== 'super_admin' && (
                        <span
                          className={`absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full flex items-center justify-center border border-[#0E2821] ${
                            isAuthed ? 'bg-[#34A87C] text-white' : 'bg-slate-700 text-slate-300'
                          }`}
                        >
                          {isAuthed ? <CheckCircle2 className="w-2.5 h-2.5" /> : <Lock className="w-2 h-2" />}
                        </span>
                      )}
                    </button>
                    <span className="pointer-events-none opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-5 transition-all duration-200 absolute left-[92px] top-1/2 -translate-y-1/2 whitespace-nowrap px-3 py-1.5 rounded-full bg-[#0E2821] text-[#8BE0BA] text-xs font-bold shadow-xl border border-[#3ee8d8]/45 z-50">
                      {r.label}
                    </span>
                  </div>
                );
              })
            : tasksForCurrentRole.map((task, idx) => {
                const isActive = activeTask === task.id || (!activeTask && idx === 0);
                return (
                  <div key={task.id} className="relative group w-full flex items-center justify-center">
                    <button
                      onClick={() => handleTaskClick(task.id)}
                      className={`relative w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 ease-out ${
                        isActive
                          ? 'v22-floating-orb translate-x-7 scale-110 ring-4 ring-[#F4F6F5]'
                          : 'text-emerald-100/65 hover:text-[#0E2821] hover:bg-gradient-to-br hover:from-[#3ee8d8] hover:to-[#34A87C] hover:translate-x-7 hover:scale-110 hover:shadow-[0_0_22px_4px_rgba(62,232,216,0.55)] hover:ring-4 hover:ring-[#F4F6F5]'
                      }`}
                      title={task.label}
                      aria-label={task.label}
                    >
                      {task.icon}
                    </button>
                    <span className="pointer-events-none opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-5 transition-all duration-200 absolute left-[92px] top-1/2 -translate-y-1/2 whitespace-nowrap px-3 py-1.5 rounded-full bg-[#0E2821] text-[#8BE0BA] text-xs font-bold shadow-xl border border-[#3ee8d8]/45 z-50">
                      {task.label}
                    </span>
                  </div>
                );
              })}
        </nav>

        {/* Bottom Utility: Reset State */}
        <button
          onClick={resetDemoData}
          className="w-10 h-10 rounded-full text-emerald-100/50 hover:text-[#0E2821] hover:bg-[#3ee8d8] hover:shadow-[0_0_14px_rgba(62,232,216,0.5)] flex items-center justify-center transition-all duration-200"
          title="Reset Demo State"
          aria-label="Reset Demo State"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </aside>

      {/* Mobile & Tablet Top Task / Role Glass Bar */}
      <div className="lg:hidden bg-[#0E2821] text-white px-3 py-2.5 flex items-center gap-2 overflow-x-auto border-b border-white/10">
        <button
          onClick={signOutToLogin}
          className="text-[#8BE0BA] p-1.5 rounded-lg bg-white/10 shrink-0"
          title="Return to Login Page"
        >
          {topLogo.icon}
        </button>
        {(isSuperAdminSession && currentRole === 'super_admin' ? superAdminRoles : tasksForCurrentRole).map((item, idx) => {
          const isSuperMode = isSuperAdminSession && currentRole === 'super_admin';
          const isActive = isSuperMode ? currentRole === item.id : (activeTask === item.id || (!activeTask && idx === 0));
          return (
            <button
              key={item.id}
              onClick={() => (isSuperMode ? switchRole(item.id) : handleTaskClick(item.id))}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                isActive
                  ? 'v22-floating-orb -translate-y-0.5 scale-105'
                  : 'text-emerald-100/75 hover:bg-white/10 hover:-translate-y-0.5'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </>
  );
}
