import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Building2,
  CheckCircle,
  XCircle,
  Clock,
  Plus,
  TrendingUp,
  Users,
  GraduationCap,
  Search,
  ChevronLeft,
  ChevronRight,
  Bell,
  Sparkles
} from 'lucide-react';
import AddCollegeModal from '../components/modals/AddCollegeModal';
import SaaSMetricsAnalytics from '../components/SaaSMetricsAnalytics';

export default function SuperAdminView() {
  const { colleges, announcements, approveCollege, rejectCollege } = useApp();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDay, setSelectedDay] = useState(1);
  const [chartMode, setChartMode] = useState('weekly');
  const [feedTab, setFeedTab] = useState('all');

  const filteredColleges = colleges.filter((col) => {
    const matchesStatus = filterStatus === 'all' || col.status === filterStatus;
    const matchesSearch =
      col.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      col.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      col.city.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const totalStudents = colleges.reduce((sum, c) => sum + (c.studentsCount || 0), 0);
  const totalFaculty = colleges.reduce((sum, c) => sum + (c.facultyCount || 0), 0);
  const approvedCount = colleges.filter((c) => c.status === 'approved').length;
  const pendingCount = colleges.filter((c) => c.status === 'pending').length;

  const weekDays = [
    { day: 'Mon', num: 30 },
    { day: 'Tue', num: 1 },
    { day: 'Wed', num: 2 },
    { day: 'Thu', num: 3 },
    { day: 'Fri', num: 4 },
    { day: 'Sat', num: 5 },
    { day: 'Sun', num: 6 }
  ];

  const weeklyBars = chartMode === 'weekly'
    ? [
        { label: 'M', pct: 68, color: 'bg-[#F29F74]' },
        { label: 'T', pct: 92, color: 'bg-[#0E2821]' },
        { label: 'W', pct: 54, color: 'bg-[#34A87C]' },
        { label: 'T', pct: 84, color: 'bg-[#F29F74]' },
        { label: 'F', pct: 76, color: 'bg-[#0E2821]' },
        { label: 'S', pct: 48, color: 'bg-[#34A87C]' },
        { label: 'S', pct: 62, color: 'bg-[#F29F74]' }
      ]
    : [
        { label: 'W1', pct: 72, color: 'bg-[#0E2821]' },
        { label: 'W2', pct: 88, color: 'bg-[#34A87C]' },
        { label: 'W3', pct: 64, color: 'bg-[#F29F74]' },
        { label: 'W4', pct: 95, color: 'bg-[#0E2821]' },
        { label: 'W5', pct: 78, color: 'bg-[#34A87C]' },
        { label: 'W6', pct: 82, color: 'bg-[#F29F74]' },
        { label: 'W7', pct: 90, color: 'bg-[#0E2821]' }
      ];

  return (
    <div className="space-y-5 animate-fadeIn">
      {/* Row 1: V22 Asymmetric Hero + Calendar Strip */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Deep Forest-Green Hero Card */}
        <div className="lg:col-span-7 rounded-[24px] bg-[#0E2821] text-white p-6 md:p-7 shadow-lg shadow-[#0E2821]/10 flex flex-col justify-between gap-6 relative overflow-hidden">
          <div className="flex items-start justify-between gap-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#8BE0BA] text-[11px] font-semibold">
              <Sparkles className="w-3.5 h-3.5" /> Multi-Tenant Campus OS
            </span>
            {/* Stacked Institutional Avatars */}
            <div className="flex -space-x-2">
              {colleges.slice(0, 3).map((c) => (
                <div
                  key={c.id}
                  className="w-8 h-8 rounded-full bg-[#14362D] border-2 border-[#0E2821] flex items-center justify-center text-[10px] font-bold text-[#8BE0BA]"
                  title={c.name}
                >
                  {c.code.slice(0, 3)}
                </div>
              ))}
              <div className="w-8 h-8 rounded-full bg-[#F29F74] border-2 border-[#0E2821] flex items-center justify-center text-[10px] font-bold text-[#0E2821]">
                +{colleges.length}
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight leading-tight">
                Campus operations, always{' '}
                <span className="italic font-semibold text-[#F29F74]">better</span> together
              </h1>
              <p className="mt-2 text-xs md:text-sm text-emerald-100/75 max-w-md">
                Onboard universities, approve institutional licenses, and monitor real-time academic telemetry.
              </p>
            </div>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#F29F74] hover:bg-[#E58D4E] text-xs font-bold text-[#0E2821] shadow-md transition-colors btn-press shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Onboard College</span>
            </button>
          </div>
        </div>

        {/* Right: V22 7-Day Calendar & Campus Snapshot */}
        <div className="lg:col-span-5 v22-card p-6 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-[#0E2821]">December, 2026</h2>
              <p className="text-xs text-slate-500">Academic & Onboarding Schedule</p>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors"
                aria-label="Previous week"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors"
                aria-label="Next week"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1.5">
            {weekDays.map((d) => {
              const isSelected = selectedDay === d.num;
              return (
                <button
                  key={d.num}
                  type="button"
                  onClick={() => setSelectedDay(d.num)}
                  className={`py-2.5 rounded-2xl flex flex-col items-center gap-1 text-xs font-semibold transition-all btn-press ${
                    isSelected
                      ? 'bg-[#0E2821] text-white shadow-md'
                      : 'bg-slate-100/70 text-slate-600 hover:bg-[#D8F3E5]/60'
                  }`}
                >
                  <span className={`text-[10px] ${isSelected ? 'text-[#8BE0BA]' : 'text-slate-400'}`}>{d.day}</span>
                  <span className="tabular-nums">{d.num}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
            <span className="text-slate-500">Active Institutions</span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#D8F3E5] text-[#0E2821] font-bold tabular-nums">
              {approvedCount} Live • {pendingCount} Pending
            </span>
          </div>
        </div>
      </div>

      {/* Row 2: V22 Bento Analytics (KPI + Vertical Gauge | 7-Bar Capsule Chart | Live Feed) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
        {/* KPI + Vertical Capsule Progress Gauge */}
        <div className="lg:col-span-4 v22-card p-6 flex items-stretch justify-between gap-4">
          <div className="flex flex-col justify-between flex-1">
            <div>
              <p className="text-xs font-medium text-slate-500">Total Enrolled Students</p>
              <h3 className="text-3xl font-bold text-[#0E2821] mt-1 tabular-nums">
                {totalStudents.toLocaleString()}
              </h3>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#34A87C] mt-1">
                <TrendingUp className="w-3.5 h-3.5" /> 100% renewal rate
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-4 border-t border-slate-100">
              <div className="p-2.5 rounded-xl bg-[#F4F6F5]">
                <p className="text-[11px] text-slate-500">Active Faculty</p>
                <p className="text-base font-bold text-[#0E2821] tabular-nums">{totalFaculty.toLocaleString()}</p>
              </div>
              <div className="p-2.5 rounded-xl bg-[#FDE4D3]/50">
                <p className="text-[11px] text-slate-600">Pending Review</p>
                <p className="text-base font-bold text-[#0E2821] tabular-nums">{pendingCount}</p>
              </div>
            </div>
          </div>

          {/* Vertical Capsule Gauge */}
          <div className="flex flex-col items-center justify-between gap-1.5 shrink-0">
            <span className="text-[10px] font-bold text-[#34A87C] tabular-nums">92%</span>
            <div className="w-7 h-32 rounded-full bg-slate-100 p-1 flex items-end overflow-hidden">
              <div
                className="w-full rounded-full bg-gradient-to-t from-[#34A87C] to-[#8BE0BA]"
                style={{ height: '92%' }}
              />
            </div>
            <span className="text-[10px] text-slate-400 font-medium">Uptime</span>
          </div>
        </div>

        {/* 7-Bar Rounded Capsule Chart */}
        <div className="lg:col-span-4 v22-card p-6 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-[#0E2821]">Campus Engagement</h3>
              <p className="text-xs text-slate-500">Attendance & Portal Activity</p>
            </div>
            <div className="flex items-center gap-1 p-1 rounded-full bg-slate-100 text-[11px] font-semibold">
              <button
                type="button"
                onClick={() => setChartMode('weekly')}
                className={`px-2.5 py-1 rounded-full transition-colors ${
                  chartMode === 'weekly' ? 'bg-[#0E2821] text-white' : 'text-slate-600'
                }`}
              >
                Weekly
              </button>
              <button
                type="button"
                onClick={() => setChartMode('monthly')}
                className={`px-2.5 py-1 rounded-full transition-colors ${
                  chartMode === 'monthly' ? 'bg-[#0E2821] text-white' : 'text-slate-600'
                }`}
              >
                Monthly
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2.5 items-end h-28 pt-2">
            {weeklyBars.map((bar, i) => (
              <div key={i} className="flex flex-col items-center gap-1.5 h-full justify-end">
                <div className="w-5 flex-1 rounded-full bg-slate-100 p-0.5 flex items-end overflow-hidden">
                  <div
                    className={`w-full rounded-full transition-all duration-300 ${bar.color}`}
                    style={{ height: `${bar.pct}%` }}
                  />
                </div>
                <span className="text-[10px] font-semibold text-slate-400">{bar.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Notifications & Circulars Feed */}
        <div className="lg:col-span-4 v22-card p-6 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#0E2821] flex items-center gap-1.5">
              <Bell className="w-4 h-4 text-[#34A87C]" /> Live Feed
            </h3>
            <div className="flex items-center gap-1 text-[11px] font-semibold">
              {['all', 'pending'].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setFeedTab(t)}
                  className={`px-2.5 py-0.5 rounded-full capitalize transition-colors ${
                    feedTab === t ? 'bg-[#D8F3E5] text-[#0E2821]' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
            {(feedTab === 'pending'
              ? colleges.filter(c => c.status === 'pending').map(c => ({
                  id: c.id,
                  title: `${c.name} (${c.code})`,
                  sub: `${c.city} • Awaiting license approval`
                }))
              : announcements.slice(0, 3).map(a => ({
                  id: a.id,
                  title: a.title,
                  sub: `${a.category} • ${a.date}`
                }))
            ).map((item) => (
              <div key={item.id} className="p-2.5 rounded-xl bg-[#F4F6F5] border border-slate-200/60">
                <p className="text-xs font-semibold text-[#0E2821] truncate">{item.title}</p>
                <p className="text-[11px] text-slate-500 truncate mt-0.5">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Unique Enterprise Feature: SaaS Metrics & Predictive ARR Engine */}
      <SaaSMetricsAnalytics />

      {/* College Directory & Approval Queue */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
        {/* Table Controls */}
        <div className="p-5 border-b border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search college, city, or code..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
              />
            </div>
            <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl text-xs font-semibold">
              <button
                onClick={() => setFilterStatus('all')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  filterStatus === 'all' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All ({colleges.length})
              </button>
              <button
                onClick={() => setFilterStatus('approved')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  filterStatus === 'approved' ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Approved ({approvedCount})
              </button>
              <button
                onClick={() => setFilterStatus('pending')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  filterStatus === 'pending' ? 'bg-white text-amber-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Pending ({pendingCount})
              </button>
            </div>
          </div>
          <span className="text-xs text-slate-400">
            Showing {filteredColleges.length} of {colleges.length} registered institutions
          </span>
        </div>

        {/* Colleges Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50/80 text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-100">
              <tr>
                <th className="px-6 py-4">College Details</th>
                <th className="px-4 py-4">Location</th>
                <th className="px-4 py-4">SaaS Tier</th>
                <th className="px-4 py-4">Capacity</th>
                <th className="px-4 py-4">Status</th>
                <th className="px-6 py-4 text-right">Approval Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredColleges.map((col) => {
                const isPending = col.status === 'pending';
                const isApproved = col.status === 'approved';

                return (
                  <tr key={col.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center font-bold text-indigo-700 text-xs">
                          {col.code}
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900">{col.name}</h4>
                          <div className="flex flex-wrap items-center gap-2 mt-1">
                            <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-200">
                              Login ID: {col.loginId || `CLG-${col.code}-2026`}
                            </span>
                            <span className="text-xs text-slate-400">pwd: {col.tempPassword || `${col.code.toLowerCase()}@admin2026`}</span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-xs text-slate-600">
                      {col.city}, {col.state}
                    </td>
                    <td className="px-4 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200">
                        {col.plan}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-xs text-slate-600">
                      <div><strong className="text-slate-800">{col.studentsCount}</strong> Students</div>
                      <div className="text-slate-400">{col.facultyCount} Faculty</div>
                    </td>
                    <td className="px-4 py-4">
                      {isApproved ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <CheckCircle className="w-3.5 h-3.5" /> Approved
                        </span>
                      ) : isPending ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
                          <Clock className="w-3.5 h-3.5" /> Awaiting Review
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200">
                          <XCircle className="w-3.5 h-3.5" /> Rejected
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      {isPending ? (
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => approveCollege(col.id)}
                            className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-sm transition-all"
                          >
                            Approve College
                          </button>
                          <button
                            onClick={() => rejectCollege(col.id)}
                            className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-bold rounded-xl transition-all"
                          >
                            Reject
                          </button>
                        </div>
                      ) : (
                        <span className="text-xs text-slate-400 italic">Operational</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <AddCollegeModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />
    </div>
  );
}
