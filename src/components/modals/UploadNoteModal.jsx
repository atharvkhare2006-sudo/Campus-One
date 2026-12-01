import React, { useState, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { X, Upload, FileText, Check, Trash2 } from 'lucide-react';

export default function UploadNoteModal({ isOpen, onClose }) {
  const { uploadNote, subjects, showToast } = useApp();
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState(subjects[0]?.name || 'Database Management Systems (DBMS)');
  const [semester, setSemester] = useState('3');
  const [unit, setUnit] = useState('Unit 1');
  const [description, setDescription] = useState('');
  const [contentPreview, setContentPreview] = useState('');
  const [attachedFile, setAttachedFile] = useState(null);
  const fileInputRef = useRef(null);

  if (!isOpen) return null;

  const processSelectedFile = (file) => {
    if (!file) return;
    if (file.size > 25 * 1024 * 1024) {
      showToast('File size must be under 25 MB.', 'error');
      return;
    }

    const sizeLabel = file.size > 1024 * 1024
      ? `${(file.size / (1024 * 1024)).toFixed(2)} MB`
      : `${Math.max(1, Math.round(file.size / 1024))} KB`;

    const ext = file.name.split('.').pop()?.toLowerCase() || 'pdf';

    // Store Data URL for files up to 5 MB so students can download directly
    if (file.size <= 5 * 1024 * 1024) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setAttachedFile({
          name: file.name,
          size: sizeLabel,
          ext,
          dataUrl: String(ev.target?.result || '')
        });
      };
      reader.readAsDataURL(file);
    } else {
      setAttachedFile({
        name: file.name,
        size: sizeLabel,
        ext,
        dataUrl: ''
      });
    }

    if (!title.trim()) {
      setTitle(file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' '));
    }
  };

  const handleFileChange = (e) => {
    processSelectedFile(e.target.files?.[0]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    processSelectedFile(e.dataTransfer?.files?.[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    uploadNote({
      title,
      subject,
      semester: parseInt(semester),
      unit,
      description: description || `Lecture notes and exam reference materials for ${unit} of ${subject}.`,
      contentPreview: contentPreview || `Key concepts, summary and solved questions for ${title}. Prepared for BCA Semester ${semester}.`,
      fileType: attachedFile?.ext || 'pdf',
      fileName: attachedFile?.name || `${title}.pdf`,
      fileSize: attachedFile?.size || '2.1 MB',
      fileDataUrl: attachedFile?.dataUrl || ''
    });

    // Reset and close
    setTitle('');
    setDescription('');
    setContentPreview('');
    setAttachedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl max-w-xl w-full shadow-2xl border border-slate-100 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/70">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
              <Upload className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-800">Upload Study Material & Notes</h3>
              <p className="text-xs text-slate-500">Students will get immediate access without WhatsApp clutter</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200/50">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
              Note Title / Topic *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Unit 2: Binary Search Trees & AVL Rotations"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                Subject
              </label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
              >
                {subjects.map((sub) => (
                  <option key={sub.id} value={sub.name}>
                    {sub.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                Semester
              </label>
              <select
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
              >
                {[1, 2, 3, 4, 5, 6].map((sem) => (
                  <option key={sem} value={sem}>
                    Semester {sem}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                Unit / Module
              </label>
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
              >
                <option value="Unit 1">Unit 1</option>
                <option value="Unit 2">Unit 2</option>
                <option value="Unit 3">Unit 3</option>
                <option value="Unit 4">Unit 4</option>
                <option value="Unit 5">Unit 5</option>
                <option value="Full Syllabus">Full Syllabus</option>
                <option value="Lab Manual">Lab Manual</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
              Short Summary for Students
            </label>
            <textarea
              rows={2}
              placeholder="Highlight key exam formulas, diagrams, and important topics covered..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
              Quick Notes / Reading Preview
            </label>
            <textarea
              rows={3}
              placeholder="Paste main definitions or key lecture bullet points so students can read directly on their phone screen..."
              value={contentPreview}
              onChange={(e) => setContentPreview(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-mono text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
            />
          </div>

          {/* Real Device File Picker & Dropzone */}
          <div
            onClick={() => !attachedFile && fileInputRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-xl p-4 text-center transition-colors ${
              attachedFile
                ? 'border-emerald-400 bg-emerald-50/50'
                : 'border-slate-200 hover:border-indigo-400 bg-slate-50/50 cursor-pointer'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.doc,.docx,.ppt,.pptx,.txt,.png,.jpg,.jpeg"
              onChange={handleFileChange}
              className="hidden"
            />
            {attachedFile ? (
              <div className="flex items-center justify-between gap-2 text-emerald-800 text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="truncate font-semibold">
                    {attachedFile.name} <span className="text-emerald-600 font-normal">({attachedFile.size})</span>
                  </span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      fileInputRef.current?.click();
                    }}
                    className="px-2 py-1 rounded-lg bg-white border border-emerald-200 text-emerald-700 hover:bg-emerald-100 font-semibold"
                  >
                    Change
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setAttachedFile(null);
                      if (fileInputRef.current) fileInputRef.current.value = '';
                    }}
                    className="p-1 rounded-lg text-rose-600 hover:bg-rose-50"
                    title="Remove file"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-1">
                <FileText className="w-6 h-6 mx-auto text-slate-400" />
                <p className="text-xs text-slate-600 font-medium">
                  Click or drag & drop a file from your device
                </p>
                <p className="text-[11px] text-slate-400">PDF, DOCX, PPTX, TXT, Images up to 25 MB</p>
              </div>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-md shadow-indigo-600/20 transition-all flex items-center gap-2"
            >
              <Upload className="w-4 h-4" />
              Publish Material
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
