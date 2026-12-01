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
  const { currentRole, switchRole, authenticatedSessions, resetDemoData } = useApp();

  const roles = [
    { id: 'super_admin', label: 'Super Admin', icon: <Shield className="w-5 h-5" /> },
    { id: 'college_admin', label: 'College Admin', icon: <Building2 className="w-5 h-5" /> },
    { id: 'faculty', label: 'Faculty', icon: <GraduationCap className="w-5 h-5" /> },
    { id: 'student', label: 'Student', icon: <UserCheck className="w-5 h-5" /> },
    { id: 'parent', label: 'Parent Admin', icon: <Users className="w-5 h-5" /> }
  ];

  return (
    <>
      {/* Desktop Floating Left Forest-Green Rail with Neon Wave */}
      <aside
        className="hidden lg:flex flex-col items-center justify-between w-[78px] shrink-0 m-4 mr-0 py-5 rounded-[28px] bg-[#0E2821]/95 backdrop-blur-xl text-white v22-neon-rail sticky top-4 h-[calc(100vh-2rem)] z-40"
        aria-label="Portal Navigation Rail"
      >
        {/* Top Geometric Brand Mark */}
        <button
          onClick={() => switchRole('super_admin')}
          className="w-11 h-11 rounded-2xl bg-white/10 hover:bg-white/15 border border-[#3ee8d8]/30 flex items-center justify-center text-[#8BE0BA] font-black text-base tracking-tighter transition-colors"
          title="Campus One OS"
        >
          //
        </button>

        {/* Middle Portal Icons with Neon Wave Crest on Active */}
        <nav className="flex flex-col items-center gap-3 w-full">
          {roles.map((r) => {
            const isActive = currentRole === r.id;
            const isAuthed = r.id === 'super_admin' || Boolean(authenticatedSessions && authenticatedSessions[r.id]);

            return (
              <div key={r.id} className="relative group w-full flex items-center justify-center">
                {/* Neon Wave SVG Crest on the right edge when active */}
                {isActive && (
                  <svg
                    viewBox="0 0 18 56"
                    className="absolute -right-[2px] top-1/2 -translate-y-1/2 w-[18px] h-[56px] pointer-events-none v22-neon-wave-glow transition-all duration-300"
                    fill="none"
                  >
                    <path
                      d="M17 1 C17 12, 3 16, 3 28 C3 40, 17 44, 17 55"
                      stroke="#3ee8d8"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                  </svg>
                )}

                <button
                  onClick={() => switchRole(r.id)}
                  className={`relative w-11 h-11 rounded-2xl flex items-center justify-center transition-all duration-300 btn-press ${
                    isActive
                      ? 'v22-mint-halo border border-[#3ee8d8]/60 scale-105'
                      : 'text-emerald-100/60 hover:text-white hover:bg-white/10'
                  }`}
                  title={r.label}
                  aria-label={r.label}
                >
                  {r.icon}
                </button>

                {/* Auth dot */}
                {r.id !== 'super_admin' && (
                  <span
                    className={`absolute top-0 right-3 w-3.5 h-3.5 rounded-full flex items-center justify-center border border-[#0E2821] ${
                      isAuthed ? 'bg-[#34A87C] text-white' : 'bg-slate-700 text-slate-300'
                    }`}
                  >
                    {isAuthed ? <CheckCircle2 className="w-2.5 h-2.5" /> : <Lock className="w-2 h-2" />}
                  </span>
                )}

                {/* Hover Tooltip */}
                <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute left-[84px] top-1/2 -translate-y-1/2 whitespace-nowrap px-2.5 py-1 rounded-lg bg-[#0E2821] text-[#8BE0BA] text-xs font-semibold shadow-lg border border-[#3ee8d8]/40 z-50">
                  {r.label}
                </span>
              </div>
            );
          })}
        </nav>

        {/* Bottom Utility: Reset State */}
        <button
          onClick={resetDemoData}
          className="w-10 h-10 rounded-xl text-emerald-100/50 hover:text-[#8BE0BA] hover:bg-white/10 flex items-center justify-center transition-colors"
          title="Reset Demo State"
          aria-label="Reset Demo State"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </aside>

      {/* Mobile & Tablet Top Neon-Wave Glass Switcher */}
      <div className="lg:hidden bg-[#0E2821] text-white px-3 py-2 flex items-center gap-1.5 overflow-x-auto border-b-2 border-[#3ee8d8]/50 shadow-[0_4px_16px_rgba(62,232,216,0.18)]">
        <span className="text-[#8BE0BA] font-black text-sm px-2 shrink-0">//</span>
        {roles.map((r) => {
          const isActive = currentRole === r.id;
          return (
            <button
              key={r.id}
              onClick={() => switchRole(r.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                isActive
                  ? 'v22-mint-halo border border-[#3ee8d8]/60 text-[#8BE0BA]'
                  : 'text-emerald-100/70 hover:bg-white/10'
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
