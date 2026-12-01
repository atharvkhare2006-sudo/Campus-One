import React, { useState } from 'react';
import {
  User,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Shield,
  Building2,
  GraduationCap,
  UserCheck,
  Users,
  AlertCircle,
  Sparkles
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function LoginLandingPage() {
  const { loginWithCredentials, colleges, faculty, students } = useApp();

  const [selectedRole, setSelectedRole] = useState('student');
  const [loginId, setLoginId] = useState(students[0]?.enrollmentNo || '0103CA231045');
  const [password, setPassword] = useState(students[0]?.tempPassword || 'student@rohan');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [rippleKey, setRippleKey] = useState(0);

  const roles = [
    { id: 'college_admin', label: 'College Admin', icon: <Building2 className="w-3.5 h-3.5" /> },
    { id: 'faculty', label: 'Faculty', icon: <GraduationCap className="w-3.5 h-3.5" /> },
    { id: 'student', label: 'Student', icon: <UserCheck className="w-3.5 h-3.5" /> },
    { id: 'parent', label: 'Parent Admin', icon: <Users className="w-3.5 h-3.5" /> },
    { id: 'super_admin', label: 'Super Admin', icon: <Shield className="w-3.5 h-3.5" /> }
  ];

  const loadRoleDefaults = (role) => {
    if (role === 'college_admin') {
      const col = colleges[0] || {};
      setLoginId(col.loginId || 'CLG-AITM-2026');
      setPassword(col.tempPassword || 'aitm@admin2026');
    } else if (role === 'faculty') {
      const fac = faculty[0] || {};
      setLoginId(fac.loginId || 'FAC-BCA-101');
      setPassword(fac.tempPassword || 'faculty@aitm');
    } else if (role === 'student') {
      const stu = students[0] || {};
      setLoginId(stu.enrollmentNo || '0103CA231045');
      setPassword(stu.tempPassword || 'student@rohan');
    } else if (role === 'parent') {
      const stu = students[0] || {};
      setLoginId(stu.enrollmentNo || '0103CA231045');
      setPassword(stu.parentPin || '95891');
    } else if (role === 'super_admin') {
      setLoginId('admin@campusone.io');
      setPassword('superadmin@2026');
    }
  };

  const handleRoleSwitch = (roleId) => {
    setSelectedRole(roleId);
    setErrorMsg('');
    setRippleKey((k) => k + 1);
    loadRoleDefaults(roleId);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!loginId.trim()) {
      setErrorMsg('Please enter your Enrollment Number or Login ID.');
      return;
    }
    const ok = loginWithCredentials({ role: selectedRole, loginId, password });
    if (!ok) {
      setErrorMsg('Invalid credentials. Please check your Enrollment / Login ID and Password.');
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#081A15] flex items-center justify-center p-4 sm:p-6">
      {/* Campus One Theme-Based Flowing Background Waves (Forest Green, Mint & Warm Peach) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full opacity-35 blur-3xl"
          style={{ background: 'radial-gradient(circle, #34A87C 0%, transparent 70%)' }}
        />
        <div
          className="absolute -bottom-40 -right-24 w-[560px] h-[560px] rounded-full opacity-30 blur-3xl"
          style={{ background: 'radial-gradient(circle, #F29F74 0%, transparent 70%)' }}
        />
        <svg
          className="absolute inset-0 w-full h-full opacity-25"
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M-80 650 C 260 440, 560 760, 920 520 C 1180 345, 1340 460, 1520 320"
            stroke="url(#v22Wave1)"
            strokeWidth="2.5"
          />
          <path
            d="M-100 320 C 280 520, 640 160, 1020 380 C 1260 520, 1380 280, 1540 210"
            stroke="url(#v22Wave2)"
            strokeWidth="2"
          />
          <defs>
            <linearGradient id="v22Wave1" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#34A87C" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#8BE0BA" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#F29F74" stopOpacity="0.4" />
            </linearGradient>
            <linearGradient id="v22Wave2" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F29F74" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#3ee8d8" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#34A87C" stopOpacity="0.1" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Centered 45° Chamfered Liquid Glass Login Card with Entrance Animation */}
      <div className="relative z-10 w-full max-w-md animate-loginEntrance">
        {/* Top-left & Bottom-right glowing corner triangle accents */}
        <div
          className="pointer-events-none absolute -top-0.5 -left-0.5 w-8 h-8 z-20"
          style={{
            background: 'linear-gradient(135deg, #8BE0BA 0%, #34A87C 50%, transparent 52%)',
            filter: 'drop-shadow(0 0 8px rgba(139, 224, 186, 0.8))'
          }}
        />
        <div
          className="pointer-events-none absolute -bottom-0.5 -right-0.5 w-8 h-8 z-20"
          style={{
            background: 'linear-gradient(315deg, #F29F74 0%, #34A87C 50%, transparent 52%)',
            filter: 'drop-shadow(0 0 8px rgba(242, 159, 116, 0.75))'
          }}
        />

        <div className="chamfer-glass-card relative p-7 sm:p-8 border border-[#8BE0BA]/25 overflow-hidden">
          {/* Corner-glow radial ripple pulse on role switch */}
          {rippleKey > 0 && (
            <span
              key={rippleKey}
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 rounded-full bg-[#8BE0BA]/20 animate-radialRipple"
            />
          )}

          {/* Header: Welcome Back + Campus One OS */}
          <div className="text-center space-y-1.5 mb-6 relative z-10">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Welcome <span className="text-[#8BE0BA]">Back</span>
            </h1>
            <p className="text-xs font-semibold tracking-wide text-[#F29F74] uppercase">
              Campus One OS • All-in-One Campus Operating System
            </p>
            <p className="text-[11px] text-emerald-100/65">
              Enter your enrollment or institutional credentials to continue
            </p>
          </div>

          {errorMsg && (
            <div className="mb-4 p-3 rounded-xl bg-rose-500/15 border border-rose-400/35 text-rose-200 text-xs font-medium flex items-center gap-2 animate-shake relative z-10">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
            {/* Enrollment / Login ID */}
            <div>
              <label className="block text-[11px] font-semibold text-emerald-100/80 mb-1.5">
                {selectedRole === 'student' || selectedRole === 'parent'
                  ? 'Enrollment / Roll Number'
                  : 'Institutional Login ID'}
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[#8BE0BA]/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={loginId}
                  onChange={(e) => {
                    setLoginId(e.target.value);
                    setErrorMsg('');
                  }}
                  placeholder={
                    selectedRole === 'student' ? 'e.g. 0103CA231045' : 'Enter Login ID...'
                  }
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/8 border border-white/15 text-xs font-medium text-white placeholder:text-emerald-100/35 focus:outline-none focus:border-[#8BE0BA] focus:ring-2 focus:ring-[#8BE0BA]/25 transition-all"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-[11px] font-semibold text-emerald-100/80 mb-1.5">
                {selectedRole === 'parent' ? 'Guardian PIN / Password' : 'Password'}
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#8BE0BA]/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setErrorMsg('');
                  }}
                  placeholder="Enter your password..."
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-white/8 border border-white/15 text-xs font-medium text-white placeholder:text-emerald-100/35 focus:outline-none focus:border-[#8BE0BA] focus:ring-2 focus:ring-[#8BE0BA]/25 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-100/50 hover:text-[#8BE0BA] transition-colors"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Role Switcher Below Inputs */}
            <div className="pt-1">
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-emerald-100/60 mb-2">
                Login As (Select Portal Role):
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                {roles.map((r) => {
                  const active = selectedRole === r.id;
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => handleRoleSwitch(r.id)}
                      className={`flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl text-[11px] font-semibold border transition-all btn-press ${
                        active
                          ? 'bg-[#34A87C]/25 border-[#8BE0BA] text-[#8BE0BA] shadow-[0_0_12px_rgba(139,224,186,0.25)]'
                          : 'bg-white/5 border-white/10 text-emerald-100/70 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {r.icon}
                      <span className="truncate">{r.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Glowing Sign In Button */}
            <button
              type="submit"
              className="w-full mt-2 py-3 rounded-xl bg-gradient-to-r from-[#8BE0BA] via-[#34A87C] to-[#2B916A] hover:brightness-110 text-[#081A15] font-bold text-xs shadow-[0_8px_24px_rgba(52,168,124,0.35)] transition-all flex items-center justify-center gap-2 btn-press"
            >
              <span>Sign In</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="pt-2 flex items-center justify-center gap-1.5 text-[10px] text-emerald-100/50">
              <Sparkles className="w-3 h-3 text-[#F29F74]" />
              <span>Demo credentials auto-filled for selected role</span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
