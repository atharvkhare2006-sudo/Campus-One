import React, { useState, useEffect } from 'react';
import { ArrowUpRight, TrendingUp, BookOpen, Calendar, CheckCircle2 } from 'lucide-react';

function AnimatedNumber({ value, decimals = 0, suffix = '' }) {
  const [display, setDisplay] = useState(0);
  const target = Number(value) || 0;

  useEffect(() => {
    let start = 0;
    const duration = 650;
    const startTime = performance.now();
    let rafId;

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(start + (target - start) * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target]);

  return (
    <span className="tabular-nums">
      {decimals > 0 ? display.toFixed(decimals) : Math.round(display)}
      {suffix}
    </span>
  );
}

export default function StudentAnalyticsPanel({ wardData, notes, events, activeStudent }) {
  const [barsReady, setBarsReady] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setBarsReady(true), 80);
    return () => clearTimeout(t);
  }, []);

  const overallPct = Number(wardData?.overallAttendance || 88.5);
  const subjects = wardData?.subjectAttendance || [];
  const totalAttended = subjects.reduce((sum, s) => sum + (s.attended || 0), 0);
  const totalClasses = subjects.reduce((sum, s) => sum + (s.total || 0), 0);
  const registeredEvents = (events || []).filter((e) => e.isRegisteredByMe).length;

  const weekBars = [
    { day: 'S', pct: 32, active: false },
    { day: 'M', pct: 86, active: true },
    { day: 'T', pct: 92, active: true },
    { day: 'W', pct: 74, active: true },
    { day: 'T', pct: 88, active: true },
    { day: 'F', pct: 79, active: true },
    { day: 'S', pct: 38, active: false }
  ];

  // Semi-circle gauge math (radius = 70, circumference of half circle = pi * 70 ≈ 219.9)
  const radius = 70;
  const halfCirc = Math.PI * radius;
  const clampedPct = Math.min(100, Math.max(0, overallPct));
  const dashOffset = barsReady ? halfCirc * (1 - clampedPct / 100) : halfCirc;

  return (
    <div className="space-y-5 animate-fadeIn">
      {/* Row 1: 4-Card KPI Row (1 Featured Dark Forest-Green Contour Card + 3 Crisp White Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Featured Dark Forest-Green Contour Card */}
        <div className="relative overflow-hidden rounded-[22px] bg-[#0E2821] text-white p-5 shadow-lg shadow-[#0E2821]/15 flex flex-col justify-between min-h-[148px]">
          {/* Subtle curved contour lines */}
          <svg
            className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
            viewBox="0 0 280 150"
            fill="none"
          >
            <path d="M-20 130 Q 80 50, 200 95 T 310 30" stroke="#8BE0BA" strokeWidth="1.5" />
            <path d="M-10 150 Q 100 80, 210 120 T 310 65" stroke="#34A87C" strokeWidth="1.2" />
          </svg>

          <div className="relative z-10 flex items-center justify-between">
            <span className="text-xs font-semibold text-emerald-100/80">Overall Attendance</span>
            <span className="w-8 h-8 rounded-full bg-white text-[#0E2821] flex items-center justify-center shadow-xs">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </div>

          <div className="relative z-10 mt-3">
            <div className="text-3xl font-extrabold tracking-tight">
              <AnimatedNumber value={overallPct} decimals={1} suffix="%" />
            </div>
            <div className="mt-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#34A87C]/25 text-[#8BE0BA] text-[11px] font-semibold">
              <TrendingUp className="w-3 h-3" />
              <span>{overallPct >= 75 ? 'Exam Eligible (≥75%)' : 'Below 75% Threshold'}</span>
            </div>
          </div>
        </div>

        {/* Card 2: Classes Attended */}
        <div className="v22-card p-5 flex flex-col justify-between min-h-[148px] hover:border-[#34A87C]/40 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Classes Attended</span>
            <span className="w-8 h-8 rounded-full border border-slate-200 text-slate-700 flex items-center justify-center">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-3">
            <div className="text-3xl font-extrabold text-[#0E2821]">
              <AnimatedNumber value={totalAttended} />
            </div>
            <p className="text-[11px] text-slate-500 mt-1.5 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#34A87C]" />
              <span>Out of {totalClasses} total lectures</span>
            </p>
          </div>
        </div>

        {/* Card 3: Study Notes */}
        <div className="v22-card p-5 flex flex-col justify-between min-h-[148px] hover:border-[#34A87C]/40 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Course Notes</span>
            <span className="w-8 h-8 rounded-full border border-slate-200 text-slate-700 flex items-center justify-center">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-3">
            <div className="text-3xl font-extrabold text-[#0E2821]">
              <AnimatedNumber value={(notes || []).length} />
            </div>
            <p className="text-[11px] text-slate-500 mt-1.5 flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5 text-[#34A87C]" />
              <span>{activeStudent?.department || 'BCA'} • Sem {activeStudent?.semester || 3}</span>
            </p>
          </div>
        </div>

        {/* Card 4: Campus Events */}
        <div className="v22-card p-5 flex flex-col justify-between min-h-[148px] hover:border-[#34A87C]/40 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Registered Events</span>
            <span className="w-8 h-8 rounded-full border border-slate-200 text-slate-700 flex items-center justify-center">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-3">
            <div className="text-3xl font-extrabold text-[#0E2821]">
              <AnimatedNumber value={registeredEvents} />
            </div>
            <p className="text-[11px] text-slate-500 mt-1.5 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-[#F29F74]" />
              <span>{(events || []).length} campus events live</span>
            </p>
          </div>
        </div>
      </div>

      {/* Row 2: Hatched 7-Bar Vertical Pill Chart + Semi-Circular Progress Arc */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: 7-Bar Vertical Pill Chart (Hatched + Solid) */}
        <div className="lg:col-span-7 v22-card p-6 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-bold text-[#0E2821]">Weekly Attendance Analytics</h4>
              <p className="text-xs text-slate-500">Daily lecture presence across the academic week</p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#D8F3E5] text-[#0E2821] text-[11px] font-bold">
              {subjects.length} Active Subjects
            </span>
          </div>

          <div className="grid grid-cols-7 gap-3 items-end h-40 pt-3">
            {weekBars.map((bar, idx) => (
              <div key={idx} className="flex flex-col items-center gap-2 h-full justify-end">
                <div className="w-7 sm:w-8 flex-1 rounded-full bg-slate-100/80 p-1 flex items-end overflow-hidden">
                  <div
                    className={`w-full rounded-full transition-all duration-700 ease-out ${
                      bar.active
                        ? idx % 2 === 1
                          ? 'bg-gradient-to-t from-[#0E2821] to-[#34A87C]'
                          : 'bg-[#34A87C]'
                        : ''
                    }`}
                    style={{
                      height: barsReady ? `${bar.pct}%` : '8%',
                      transitionDelay: `${idx * 60}ms`,
                      ...(bar.active
                        ? {}
                        : {
                            backgroundImage:
                              'repeating-linear-gradient(-45deg, #cbd5e1, #cbd5e1 4px, #f1f5f9 4px, #f1f5f9 8px)'
                          })
                    }}
                  />
                </div>
                <span className="text-[11px] font-bold text-slate-500">{bar.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Semi-Circular Progress Arc Gauge */}
        <div className="lg:col-span-5 v22-card p-6 flex flex-col items-center justify-between gap-3">
          <div className="w-full flex items-center justify-between">
            <div>
              <h4 className="text-sm font-bold text-[#0E2821]">Semester Progress</h4>
              <p className="text-xs text-slate-500">Attendance eligibility gauge</p>
            </div>
            <span className="text-xs font-bold text-[#34A87C] tabular-nums">Target 75%</span>
          </div>

          <div className="relative w-48 h-28 flex items-end justify-center">
            <svg viewBox="0 0 180 100" className="w-full h-full overflow-visible">
              {/* Background Track Arc */}
              <path
                d="M 20 90 A 70 70 0 0 1 160 90"
                fill="none"
                stroke="#E2E8E6"
                strokeWidth="16"
                strokeLinecap="round"
              />
              {/* Animated Progress Arc */}
              <path
                d="M 20 90 A 70 70 0 0 1 160 90"
                fill="none"
                stroke="url(#v22GaugeGrad)"
                strokeWidth="16"
                strokeLinecap="round"
                strokeDasharray={halfCirc}
                strokeDashoffset={dashOffset}
                style={{ transition: 'stroke-dashoffset 0.9s cubic-bezier(0.22, 1, 0.36, 1)' }}
              />
              <defs>
                <linearGradient id="v22GaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#0E2821" />
                  <stop offset="65%" stopColor="#34A87C" />
                  <stop offset="100%" stopColor="#F29F74" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute bottom-1 text-center">
              <div className="text-2xl font-extrabold text-[#0E2821] tabular-nums">
                <AnimatedNumber value={overallPct} decimals={1} suffix="%" />
              </div>
              <p className="text-[10px] font-semibold text-slate-500">Overall Standing</p>
            </div>
          </div>

          <div className="w-full flex items-center justify-around pt-2 border-t border-slate-100 text-[11px] text-slate-600">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#0E2821]" /> Attended
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#34A87C]" /> On Track
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F29F74]" /> Target 75%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
