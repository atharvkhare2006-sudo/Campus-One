import React, { useState, useEffect } from 'react';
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

  // Stage 1: 'splash' (Welcome Back + Campus One OS for 2.2s) -> Stage 2: 'card' (Corner-merge unfold into Liquid Glass card)
  const [phase, setPhase] = useState('splash');
  const [selectedRole, setSelectedRole] = useState('student');
  const [loginId, setLoginId] = useState(students[0]?.enrollmentNo || '0103CA231045');
  const [password, setPassword] = useState(students[0]?.tempPassword || 'student@rohan');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [rippleKey, setRippleKey] = useState(1);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPhase('card');
    }, 2200);
    return () => clearTimeout(timer);
  }, []);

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
    <div className="min-h-screen relative overflow-hidden bg-[#061410] flex items-center justify-center p-4 sm:p-6">
      {/* Campus One Theme-Based Flowing Background Waves (Deep Forest Green, Mint & Warm Peach) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-32 -left-32 w-[560px] h-[560px] rounded-full opacity-35 blur-3xl"
          style={{ background: 'radial-gradient(circle, #34A87C 0%, transparent 70%)' }}
        />
        <div
          className="absolute -bottom-40 -right-24 w-[600px] h-[600px] rounded-full opacity-30 blur-3xl"
          style={{ background: 'radial-gradient(circle, #F29F74 0%, transparent 70%)' }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[360px] rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(ellipse, #3ee8d8 0%, transparent 70%)' }}
        />
        <svg
          className="absolute inset-0 w-full h-full opacity-30"
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M-80 660 C 260 440, 560 780, 920 520 C 1180 345, 1340 460, 1520 310"
            stroke="url(#v22Wave1)"
            strokeWidth="2.5"
          />
          <path
            d="M-100 310 C 280 520, 640 150, 1020 380 C 1260 520, 1380 280, 1540 200"
            stroke="url(#v22Wave2)"
            strokeWidth="2"
          />
          <path
            d="M-60 490 C 320 320, 680 620, 1060 430 C 1280 320, 1400 410, 1540 360"
            stroke="url(#v22Wave1)"
            strokeWidth="1.2"
          />
          <defs>
            <linearGradient id="v22Wave1" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#34A87C" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#8BE0BA" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#F29F74" stopOpacity="0.45" />
            </linearGradient>
            <linearGradient id="v22Wave2" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F29F74" stopOpacity="0.25" />
              <stop offset="50%" stopColor="#3ee8d8" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#34A87C" stopOpacity="0.1" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* STAGE 1: Full-Screen Welcome Back + Campus One OS Splash (2.2s) */}
      {phase === 'splash' ? (
        <div
          onClick={() => setPhase('card')}
          className="relative z-10 text-center space-y-4 px-6 cursor-pointer select-none animate-splashIn"
          title="Click to continue"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/8 border border-[#8BE0BA]/30 text-[#8BE0BA] text-xs font-semibold tracking-widest uppercase backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-[#F29F74]" />
            Higher Education & Campus OS
          </div>
          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-white leading-none">
            Welcome <span className="text-[#8BE0BA]">Back</span>
          </h1>
          <p className="text-xl sm:text-3xl font-bold tracking-tight text-[#F29F74]">
            Campus One OS
          </p>
          <div className="pt-4 flex items-center justify-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#8BE0BA] animate-ping" />
            <span className="text-xs text-emerald-100/60 tracking-wide">
              Initializing secure workspace...
            </span>
          </div>
        </div>
      ) : (
        /* STAGE 2: Merged Corners Unfold Apart into 45° Chamfered Liquid Glass Card */
        <div className="relative z-10 w-full max-w-md">
          {/* Top-left & Bottom-right glowing corner glass triangles (start merged at center, then unfold to corners) */}
          <div
            className="pointer-events-none absolute -top-1 -left-1 w-9 h-9 z-30 animate-cornerTLUnfold"
            style={{
              background: 'linear-gradient(135deg, #8BE0BA 0%, #3ee8d8 48%, transparent 51%)',
              filter: 'drop-shadow(0 0 12px rgba(62, 232, 216, 0.9))'
            }}
          />
          <div
            className="pointer-events-none absolute -bottom-1 -right-1 w-9 h-9 z-30 animate-cornerBRUnfold"
            style={{
              background: 'linear-gradient(315deg, #F29F74 0%, #8BE0BA 48%, transparent 51%)',
              filter: 'drop-shadow(0 0 12px rgba(242, 159, 116, 0.85))'
            }}
          />

          <div className="chamfer-glass-shell animate-cardUnfold">
            <div className="chamfer-glass-card relative p-7 sm:p-8 overflow-hidden">
              {/* Corner-glow radial ripple pulse on unfold & role switch */}
              <span
                key={rippleKey}
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-[#3ee8d8]/20 animate-radialRipple"
              />

              {/* Card Header: Welcome Back + Campus One OS */}
              <div className="text-center space-y-1.5 mb-6 relative z-10">
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  Welcome <span className="text-[#8BE0BA]">Back</span>
                </h1>
                <p className="text-xs font-bold tracking-wider text-[#F29F74] uppercase">
                  Campus One OS
                </p>
                <p className="text-[11px] text-emerald-100/65">
                  Sign in with your enrollment or institutional ID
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
                    <User className="w-4 h-4 text-[#8BE0BA]/80 absolute left-3.5 top-1/2 -translate-y-1/2" />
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
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.07] border border-white/15 text-xs font-medium text-white placeholder:text-emerald-100/35 focus:outline-none focus:border-[#3ee8d8] focus:shadow-[0_0_16px_rgba(62,232,216,0.22)] transition-all"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="block text-[11px] font-semibold text-emerald-100/80 mb-1.5">
                    {selectedRole === 'parent' ? 'Guardian PIN / Password' : 'Password'}
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#8BE0BA]/80 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        setErrorMsg('');
                      }}
                      placeholder="Enter your password..."
                      className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-white/[0.07] border border-white/15 text-xs font-medium text-white placeholder:text-emerald-100/35 focus:outline-none focus:border-[#3ee8d8] focus:shadow-[0_0_16px_rgba(62,232,216,0.22)] transition-all"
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
                    Login As (Portal Role):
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
                              ? 'bg-[#34A87C]/25 border-[#3ee8d8] text-[#8BE0BA] shadow-[0_0_14px_rgba(62,232,216,0.25)]'
                              : 'bg-white/[0.05] border-white/10 text-emerald-100/70 hover:bg-white/10 hover:text-white'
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
                  className="w-full mt-2 py-3 rounded-xl bg-gradient-to-r from-[#8BE0BA] via-[#3ee8d8] to-[#34A87C] hover:brightness-110 text-[#061410] font-bold text-xs shadow-[0_8px_26px_rgba(62,232,216,0.35)] transition-all flex items-center justify-center gap-2 btn-press"
                >
                  <span>Sign In</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
