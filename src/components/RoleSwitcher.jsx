import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Shield,
  Building2,
  GraduationCap,
  UserCheck,
  Users,
  Lock,
  CheckCircle2,
  RotateCcw
} from 'lucide-react';

export default function RoleSwitcher() {
  const { currentRole, signedInRole, switchRole, authenticatedSessions, resetDemoData, signOutToLogin } = useApp();

  const allRoles = [
    { id: 'super_admin', label: 'Super Admin', icon: <Shield className="w-5 h-5" /> },
    { id: 'college_admin', label: 'College Admin', icon: <Building2 className="w-5 h-5" /> },
    { id: 'faculty', label: 'Faculty', icon: <GraduationCap className="w-5 h-5" /> },
    { id: 'student', label: 'Student', icon: <UserCheck className="w-5 h-5" /> },
    { id: 'parent', label: 'Parent Admin', icon: <Users className="w-5 h-5" /> }
  ];

  // Strict Role Isolation: non-Super-Admin users only see their own portal in the rail
  const roles = signedInRole && signedInRole !== 'super_admin'
    ? allRoles.filter(r => r.id === signedInRole)
    : allRoles;

  return (
    <>
      {/* Desktop Floating Left Forest-Green Rail with Menu 6 Floating Button Effect */}
      <aside
        className="hidden lg:flex flex-col items-center justify-between w-[76px] shrink-0 m-4 mr-0 py-5 rounded-[28px] bg-[#0E2821]/95 backdrop-blur-xl text-white v22-glass-rail sticky top-4 h-[calc(100vh-2rem)] z-40"
        aria-label="Portal Navigation Rail"
      >
        {/* Top Geometric Brand Mark */}
        <button
          onClick={() => (signedInRole === 'super_admin' ? switchRole('super_admin') : signOutToLogin())}
          className="w-11 h-11 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 flex items-center justify-center text-[#8BE0BA] font-black text-base tracking-tighter transition-colors"
          title={signedInRole === 'super_admin' ? 'Campus One OS' : 'Return to Login Page'}
        >
          //
        </button>

        {/* Middle Portal Icons — Menu 6 Floating Circular Button on Active & Hover */}
        <nav className="flex flex-col items-center gap-3.5 w-full">
          {roles.map((r) => {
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

                  {/* Auth status dot */}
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

                {/* Floating Name Pill beside the popped circular orb */}
                <span className="pointer-events-none opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-5 transition-all duration-200 absolute left-[92px] top-1/2 -translate-y-1/2 whitespace-nowrap px-3 py-1.5 rounded-full bg-[#0E2821] text-[#8BE0BA] text-xs font-bold shadow-xl border border-[#3ee8d8]/45 z-50">
                  {r.label}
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

      {/* Mobile & Tablet Top Floating-Button Glass Bar */}
      <div className="lg:hidden bg-[#0E2821] text-white px-3 py-2.5 flex items-center gap-2 overflow-x-auto border-b border-white/10">
        <span className="text-[#8BE0BA] font-black text-sm px-2 shrink-0">//</span>
        {roles.map((r) => {
          const isActive = currentRole === r.id;
          return (
            <button
              key={r.id}
              onClick={() => switchRole(r.id)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                isActive
                  ? 'v22-floating-orb -translate-y-0.5 scale-105'
                  : 'text-emerald-100/75 hover:bg-white/10 hover:-translate-y-0.5'
              }`}
            >
              {r.icon}
              <span>{r.label}</span>
            </button>
          );
        })}
      </div>
    </>
  );
}
