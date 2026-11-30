import React from 'react';
import { useApp } from '../context/AppContext';
import { Shield, Building2, GraduationCap, UserCheck, Users, Lock, CheckCircle2 } from 'lucide-react';

export default function RoleSwitcher() {
  const { currentRole, switchRole, authenticatedSessions } = useApp();

  const roles = [
    {
      id: 'super_admin',
      label: 'Super Admin',
      icon: <Shield className="w-3.5 h-3.5" />
    },
    {
      id: 'college_admin',
      label: 'College Admin',
      icon: <Building2 className="w-3.5 h-3.5" />
    },
    {
      id: 'faculty',
      label: 'Faculty',
      icon: <GraduationCap className="w-3.5 h-3.5" />
    },
    {
      id: 'student',
      label: 'Student',
      icon: <UserCheck className="w-3.5 h-3.5" />
    },
    {
      id: 'parent',
      label: 'Parent Admin',
      icon: <Users className="w-3.5 h-3.5" />
    }
  ];

  return (
    <div className="bg-slate-950 text-slate-300 border-b border-slate-800/90 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-slate-400">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            Live Workspace
          </span>
          <span className="text-slate-700 hidden sm:inline">|</span>
          <span className="hidden sm:inline text-slate-400 font-medium">Portal Switcher</span>
        </div>

        <nav className="flex items-center gap-1 overflow-x-auto" aria-label="Portal Navigation">
          {roles.map((r) => {
            const isActive = currentRole === r.id;
            const isAuthed = r.id === 'super_admin' || Boolean(authenticatedSessions && authenticatedSessions[r.id]);

            return (
              <button
                key={r.id}
                onClick={() => switchRole(r.id)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-medium transition-colors whitespace-nowrap btn-press ${
                  isActive
                    ? 'bg-white/12 text-white border border-white/15 shadow-xs'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-white/5 border border-transparent'
                }`}
              >
                {r.icon}
                <span>{r.label}</span>
                {r.id !== 'super_admin' && (
                  <span title={isAuthed ? 'Authenticated' : 'Requires Login ID'}>
                    {isAuthed ? (
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                    ) : (
                      <Lock className="w-3 h-3 text-slate-500" />
                    )}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
