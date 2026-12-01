import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import {
  BookOpen,
  Upload,
  Calendar,
  Sparkles,
  FileText,
  Trash2,
  Eye,
  Download,
  Users,
  CheckCircle2,
  Clock,
  Plus,
  ShieldCheck,
  UserPlus
} from 'lucide-react';
import UploadNoteModal from '../components/modals/UploadNoteModal';
import CreateEventModal from '../components/modals/CreateEventModal';
import ViewNoteModal from '../components/modals/ViewNoteModal';
import TakeAttendanceModal from '../components/modals/TakeAttendanceModal';
import AddStudentModal from '../components/modals/AddStudentModal';
import GenerateExamPaperModal from '../components/modals/GenerateExamPaperModal';

export default function FacultyView() {
  const { notes, deleteNote, events, subjects, activeAttendanceSession, students, faculty, authenticatedSessions, portalAction } = useApp();
  const activeFaculty = authenticatedSessions?.faculty || faculty[0];
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isEventOpen, setIsEventOpen] = useState(false);
  const [isAttendanceOpen, setIsAttendanceOpen] = useState(false);
  const [isAddStudentOpen, setIsAddStudentOpen] = useState(false);
  const [isExamPaperOpen, setIsExamPaperOpen] = useState(false);
  const [selectedNote, setSelectedNote] = useState(null);
  const [selectedSubjectFilter, setSelectedSubjectFilter] = useState('all');

  useEffect(() => {
    if (!portalAction?.action) return;
    if (portalAction.action === 'fac_attendance') setIsAttendanceOpen(true);
    else if (portalAction.action === 'fac_enroll') setIsAddStudentOpen(true);
    else if (portalAction.action === 'fac_exam') setIsExamPaperOpen(true);
    else if (portalAction.action === 'fac_upload') setIsUploadOpen(true);
    else if (portalAction.action === 'fac_event') setIsEventOpen(true);
  }, [portalAction]);

  const filteredNotes = notes.filter(
    (n) => selectedSubjectFilter === 'all' || n.subject === selectedSubjectFilter
  );

  return (
    <div className="space-y-6">
      {/* Faculty Header (V22 Forest Green Anchor) */}
      <div className="rounded-[24px] bg-[#0E2821] text-white px-6 py-6 shadow-lg shadow-[#0E2821]/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          {activeFaculty?.photoUrl ? (
            <img
              src={activeFaculty.photoUrl}
              alt={activeFaculty.name}
              className="w-12 h-12 rounded-2xl object-cover border-2 border-[#8BE0BA]/50 shrink-0 mt-0.5"
            />
          ) : (
            <div className="w-11 h-11 rounded-2xl bg-white/10 text-[#8BE0BA] flex items-center justify-center shrink-0 mt-0.5">
              <BookOpen className="w-5 h-5" />
            </div>
          )}
          <div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white">
              Welcome, {activeFaculty?.name || 'Faculty Member'}
            </h1>
            <div className="flex flex-wrap items-center gap-2 text-xs text-emerald-100/80 mt-1.5">
              <span>{activeFaculty?.designation || 'Faculty Member'}</span>
              <span className="text-white/30">•</span>
              <span>Dept. of {activeFaculty?.department || 'Computer Applications'}</span>
              <span className="text-white/30">•</span>
              <span className="font-mono font-semibold text-[#8BE0BA] bg-white/10 px-2 py-0.5 rounded-full">{activeFaculty?.loginId || 'FAC-BCA-101'}</span>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setIsAttendanceOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F29F74] hover:bg-[#E58D4E] font-bold text-[#0E2821] shadow-sm transition-colors text-xs btn-press"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            Take Attendance
          </button>
          <button
            onClick={() => setIsAddStudentOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 font-medium text-white transition-colors text-xs btn-press"
          >
            <UserPlus className="w-3.5 h-3.5" />
            Enroll Student
          </button>
          <button
            onClick={() => setIsExamPaperOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#34A87C]/25 hover:bg-[#34A87C]/40 border border-[#8BE0BA]/30 font-medium text-[#8BE0BA] transition-colors text-xs btn-press"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Exam Paper Architect
          </button>
          <button
            onClick={() => setIsUploadOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 font-medium text-white transition-colors text-xs btn-press"
          >
            <Upload className="w-3.5 h-3.5" />
            Upload Material
          </button>
          <button
            onClick={() => setIsEventOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 font-medium text-white transition-colors text-xs btn-press"
          >
            <Calendar className="w-3.5 h-3.5" />
            Host Event
          </button>
        </div>
      </div>

      {/* Metrics for Faculty */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Materials Published</p>
            <h3 className="text-2xl font-extrabold text-slate-900 mt-1">{notes.length}</h3>
            <p className="text-xs text-indigo-600 font-semibold mt-1">Organized by Unit & Sem</p>
          </div>
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl">
            <BookOpen className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Student Downloads</p>
            <h3 className="text-2xl font-extrabold text-purple-600 mt-1">
              {notes.reduce((sum, n) => sum + (n.downloadCount || 0), 0)}
            </h3>
            <p className="text-xs text-emerald-600 font-medium mt-1">Zero WhatsApp clutter</p>
          </div>
          <div className="p-3 bg-purple-50 text-purple-600 rounded-2xl">
            <Download className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Campus Events</p>
            <h3 className="text-2xl font-extrabold text-slate-900 mt-1">{events.length}</h3>
            <p className="text-xs text-slate-500 mt-1">Hackathons & Seminars</p>
          </div>
          <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl">
            <Calendar className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Uploaded Notes Manager */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-slate-800">Published Notes & Syllabus Guides</h3>
            <p className="text-xs text-slate-400">Students instantly access and view these notes in their portal</p>
          </div>
          <div className="flex items-center gap-2">
            <select
              value={selectedSubjectFilter}
              onChange={(e) => setSelectedSubjectFilter(e.target.value)}
              className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            >
              <option value="all">All Subjects</option>
              {subjects.map((s) => (
                <option key={s.id} value={s.name}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {filteredNotes.map((note) => (
            <div key={note.id} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/60 transition-colors">
              <div className="flex items-start gap-3">
                <div className="p-2.5 bg-purple-50 text-purple-600 rounded-xl mt-1">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-md">
                      {note.unit}
                    </span>
                    <span className="text-xs text-slate-500">Sem {note.semester}</span>
                    <span className="text-[10px] text-slate-400">• {note.date}</span>
                  </div>
                  <h4 className="font-bold text-slate-900 text-sm mt-1">{note.title}</h4>
                  <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">{note.description}</p>
                  <p className="text-[11px] text-indigo-600 font-medium mt-1">
                    Subject: {note.subject} • Size: {note.fileSize}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 sm:self-center">
                <button
                  onClick={() => setSelectedNote(note)}
                  className="px-3 py-1.5 text-xs font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-xl transition-all flex items-center gap-1.5"
                >
                  <Eye className="w-3.5 h-3.5" />
                  Preview
                </button>
                <button
                  onClick={() => deleteNote(note.id)}
                  className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"
                  title="Remove Material"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <UploadNoteModal isOpen={isUploadOpen} onClose={() => setIsUploadOpen(false)} />
      <CreateEventModal isOpen={isEventOpen} onClose={() => setIsEventOpen(false)} />
      <ViewNoteModal note={selectedNote} isOpen={!!selectedNote} onClose={() => setSelectedNote(null)} />
      <TakeAttendanceModal isOpen={isAttendanceOpen} onClose={() => setIsAttendanceOpen(false)} />
      <AddStudentModal isOpen={isAddStudentOpen} onClose={() => setIsAddStudentOpen(false)} />
      <GenerateExamPaperModal isOpen={isExamPaperOpen} onClose={() => setIsExamPaperOpen(false)} />
    </div>
  );
}
