import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { SyllabusDocument, AcademicCalendarItem } from '../../types';
import { uploadFileToStorage } from '../../lib/storageHelper';
import {
  BookOpen,
  Calendar,
  Plus,
  Trash2,
  Edit2,
  ExternalLink,
  Upload,
  Check,
  X,
  FileCode2,
  AlertCircle
} from 'lucide-react';

interface AcademicsManagerProps {
  showNotification: (msg: string) => void;
}

export const AcademicsManager: React.FC<AcademicsManagerProps> = ({ showNotification }) => {
  const {
    siteConfig,
    updateSiteConfig,
    syllabusDocs,
    addSyllabusDoc,
    updateSyllabusDoc,
    deleteSyllabusDoc,
    calendarItems,
    addCalendarItem,
    updateCalendarItem,
    deleteCalendarItem
  } = useData();

  const [activeSubTab, setActiveSubTab] = useState<'syllabus' | 'calendar' | 'portal'>('syllabus');

  // Official portal link edit
  const [portalUrl, setPortalUrl] = useState(
    siteConfig?.syllabusUrl || 'https://nagalanduniversity.ac.in/links/page/dynp-nep-fyugp-syllabus'
  );

  // Syllabus Modal & form
  const [isAddSyllabusOpen, setIsAddSyllabusOpen] = useState(false);
  const [editingSyllabus, setEditingSyllabus] = useState<SyllabusDocument | null>(null);
  const [sylProgramme, setSylProgramme] = useState('B.Sc. (Honours)');
  const [sylTitle, setSylTitle] = useState('');
  const [sylCode, setSylCode] = useState('');
  const [sylCredits, setSylCredits] = useState<number>(120);
  const [sylSemester, setSylSemester] = useState('Semesters I to VI');
  const [sylFileName, setSylFileName] = useState('');
  const [sylFileUrl, setSylFileUrl] = useState('');

  // Calendar Modal & form
  const [isAddCalOpen, setIsAddCalOpen] = useState(false);
  const [editingCal, setEditingCal] = useState<AcademicCalendarItem | null>(null);
  const [calEvent, setCalEvent] = useState('');
  const [calStart, setCalStart] = useState('');
  const [calEnd, setCalEnd] = useState('');
  const [calCategory, setCalCategory] = useState('Academic');
  const [calSemester, setCalSemester] = useState('All Semesters');

  // Delete
  const [itemToDelete, setItemToDelete] = useState<{ type: 'syllabus' | 'calendar'; id: string; name: string } | null>(null);

  const handleSavePortalUrl = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteConfig({ syllabusUrl: portalUrl.trim() });
    showNotification('Official Nagaland University syllabus link updated.');
  };

  // Syllabus save
  const handleSaveSyllabus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sylTitle.trim() || !sylCode.trim()) return;

    const payload = {
      programme: sylProgramme.trim(),
      title: sylTitle.trim(),
      code: sylCode.trim(),
      credits: Number(sylCredits) || 120,
      semester: sylSemester.trim(),
      fileName: sylFileName.trim(),
      fileUrl: sylFileUrl.trim(),
      lastUpdated: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
    };

    try {
      if (editingSyllabus) {
        await updateSyllabusDoc(editingSyllabus.id, payload);
        showNotification(`Updated syllabus: ${sylTitle}`);
        setEditingSyllabus(null);
      } else {
        await addSyllabusDoc(payload);
        showNotification(`Added syllabus document: ${sylTitle}`);
        setIsAddSyllabusOpen(false);
      }

      setSylTitle('');
      setSylCode('');
      setSylCredits(120);
      setSylSemester('Semesters I to VI');
      setSylFileName('');
      setSylFileUrl('');
    } catch (err) {
      console.error('Failed to save syllabus:', err);
      showNotification('Failed to save syllabus to Firebase.');
    }
  };

  const handleSyllabusFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !e.target.files[0]) return;
    const file = e.target.files[0];
    setSylFileName(file.name);

    try {
      showNotification(`Uploading syllabus file...`);
      const res = await uploadFileToStorage(file, 'syllabus', `syl_${Date.now()}_${file.name}`);
      setSylFileUrl(res.url);
      showNotification(`Uploaded & attached ${file.name}`);
    } catch (err) {
      console.error('Syllabus upload error:', err);
      showNotification(`Upload error. Check network connection.`);
    } finally {
      e.target.value = '';
    }
  };

  // Calendar save
  const handleSaveCalendar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!calEvent.trim() || !calStart.trim()) return;

    const payload = {
      event: calEvent.trim(),
      startDate: calStart.trim(),
      endDate: calEnd.trim(),
      category: calCategory,
      semester: calSemester.trim()
    };

    try {
      if (editingCal) {
        await updateCalendarItem(editingCal.id, payload);
        showNotification(`Updated calendar item: ${calEvent}`);
        setEditingCal(null);
      } else {
        await addCalendarItem(payload);
        showNotification(`Added calendar item: ${calEvent}`);
        setIsAddCalOpen(false);
      }

      setCalEvent('');
      setCalStart('');
      setCalEnd('');
      setCalCategory('Academic');
      setCalSemester('All Semesters');
    } catch (err) {
      console.error('Failed to save calendar item:', err);
      showNotification('Failed to save calendar item to Firebase.');
    }
  };

  const confirmDelete = async () => {
    if (!itemToDelete) return;
    try {
      if (itemToDelete.type === 'syllabus') {
        await deleteSyllabusDoc(itemToDelete.id);
        showNotification(`Removed syllabus: ${itemToDelete.name}`);
      } else {
        await deleteCalendarItem(itemToDelete.id);
        showNotification(`Removed calendar event: ${itemToDelete.name}`);
      }
      setItemToDelete(null);
    } catch (err) {
      console.error('Failed to delete academic item:', err);
      showNotification('Failed to delete item from Firebase.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 rounded-2xl bg-slate-900/60 border border-white/[0.08] shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">
                Academics & Curricula
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Syllabus & Academic Calendar Manager
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Manage approved course syllabi, NEP credit frameworks, and university session schedules.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {activeSubTab === 'syllabus' && (
              <button
                onClick={() => {
                  setEditingSyllabus(null);
                  setSylProgramme('B.Sc. (Honours)');
                  setSylTitle('');
                  setSylCode('');
                  setSylCredits(120);
                  setSylSemester('Semesters I to VI');
                  setSylFileName('');
                  setSylFileUrl('');
                  setIsAddSyllabusOpen(true);
                }}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-lg shadow-blue-600/30 flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Syllabus Document</span>
              </button>
            )}

            {activeSubTab === 'calendar' && (
              <button
                onClick={() => {
                  setEditingCal(null);
                  setCalEvent('');
                  setCalStart('');
                  setCalEnd('');
                  setCalCategory('Academic');
                  setCalSemester('All Semesters');
                  setIsAddCalOpen(true);
                }}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-lg shadow-blue-600/30 flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Calendar Event</span>
              </button>
            )}
          </div>
        </div>

        {/* Sub-tabs */}
        <div className="flex items-center gap-2 pt-6">
          <button
            onClick={() => setActiveSubTab('syllabus')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer ${
              activeSubTab === 'syllabus'
                ? 'bg-blue-600 text-white'
                : 'bg-white/[0.04] text-slate-400 hover:text-white'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Syllabus Documents ({syllabusDocs.length})</span>
          </button>
          <button
            onClick={() => setActiveSubTab('calendar')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer ${
              activeSubTab === 'calendar'
                ? 'bg-blue-600 text-white'
                : 'bg-white/[0.04] text-slate-400 hover:text-white'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Academic Calendar ({calendarItems.length})</span>
          </button>
          <button
            onClick={() => setActiveSubTab('portal')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer ${
              activeSubTab === 'portal'
                ? 'bg-blue-600 text-white'
                : 'bg-white/[0.04] text-slate-400 hover:text-white'
            }`}
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>University Syllabus Portal URL</span>
          </button>
        </div>
      </div>

      {/* TAB 1: SYLLABUS DOCUMENTS */}
      {activeSubTab === 'syllabus' && (
        <div className="space-y-4">
          {syllabusDocs.map((doc) => (
            <div
              key={doc.id}
              className="p-5 rounded-2xl bg-slate-900/70 border border-white/[0.08] hover:border-white/[0.14] transition-all shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1.5 min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                    {doc.code}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-white/5 text-slate-300">
                    {doc.programme}
                  </span>
                  <h4 className="text-sm sm:text-base font-bold text-white tracking-tight">
                    {doc.title}
                  </h4>
                </div>
                <p className="text-xs text-slate-300">
                  {doc.semester} • Credits: {doc.credits}
                </p>
                {doc.fileName && (
                  <div className="flex items-center gap-2 pt-1 text-xs text-emerald-400">
                    <FileCode2 className="w-3.5 h-3.5" />
                    <span>Attached Document: {doc.fileName}</span>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2 self-end md:self-auto flex-shrink-0">
                <button
                  onClick={() => {
                    setEditingSyllabus(doc);
                    setSylProgramme(doc.programme);
                    setSylTitle(doc.title);
                    setSylCode(doc.code);
                    setSylCredits(doc.credits);
                    setSylSemester(doc.semester);
                    setSylFileName(doc.fileName || '');
                    setSylFileUrl(doc.fileUrl || '');
                  }}
                  className="p-2 rounded-xl bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 transition-colors cursor-pointer"
                  title="Edit Syllabus"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setItemToDelete({ type: 'syllabus', id: doc.id, name: doc.title })}
                  className="p-2 rounded-xl bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 transition-colors cursor-pointer"
                  title="Delete Syllabus"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: ACADEMIC CALENDAR */}
      {activeSubTab === 'calendar' && (
        <div className="space-y-3">
          {calendarItems.map((cal) => (
            <div
              key={cal.id}
              className="p-4 rounded-xl bg-slate-900/70 border border-white/[0.08] hover:border-white/[0.14] transition-all shadow-md flex items-center justify-between gap-4"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                    cal.category === 'Examination'
                      ? 'bg-amber-500/20 text-amber-300'
                      : cal.category === 'Vacation'
                      ? 'bg-rose-500/20 text-rose-300'
                      : 'bg-emerald-500/20 text-emerald-300'
                  }`}>
                    {cal.category}
                  </span>
                  <h4 className="text-xs sm:text-sm font-bold text-white truncate max-w-md">
                    {cal.event}
                  </h4>
                </div>
                <div className="flex items-center gap-3 text-[11px] text-slate-400">
                  <span>Start: {cal.startDate}</span>
                  {cal.endDate && <span>End: {cal.endDate}</span>}
                  {cal.semester && <span>• {cal.semester}</span>}
                </div>
              </div>

              <div className="flex items-center gap-1.5 flex-shrink-0">
                <button
                  onClick={() => {
                    setEditingCal(cal);
                    setCalEvent(cal.event);
                    setCalStart(cal.startDate);
                    setCalEnd(cal.endDate || '');
                    setCalCategory(cal.category);
                    setCalSemester(cal.semester || 'All Semesters');
                  }}
                  className="p-1.5 rounded-lg bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 transition-colors cursor-pointer"
                  title="Edit Calendar Item"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setItemToDelete({ type: 'calendar', id: cal.id, name: cal.event })}
                  className="p-1.5 rounded-lg bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 transition-colors cursor-pointer"
                  title="Delete Calendar Item"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: PORTAL LINK CONFIG */}
      {activeSubTab === 'portal' && (
        <form onSubmit={handleSavePortalUrl} className="p-6 rounded-2xl bg-slate-900/60 border border-white/[0.08] shadow-xl space-y-4 max-w-2xl">
          <h4 className="text-sm font-bold text-white">
            Official Nagaland University NEP FYUGP Syllabus Portal Link
          </h4>
          <p className="text-xs text-slate-400">
            This URL powers the "Open Syllabus Portal" button in the public website header and syllabus view.
          </p>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">
              Portal URL
            </label>
            <input
              type="url"
              required
              value={portalUrl}
              onChange={e => setPortalUrl(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <button
            type="submit"
            className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white shadow-lg shadow-blue-600/30 flex items-center gap-1.5 cursor-pointer"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Save Portal URL</span>
          </button>
        </form>
      )}

      {/* SYLLABUS MODAL */}
      {(isAddSyllabusOpen || editingSyllabus) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-lg rounded-2xl bg-slate-900 border border-blue-500/40 p-6 shadow-2xl space-y-4 text-slate-100">
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-blue-400" />
                {editingSyllabus ? 'Edit Syllabus Document' : 'Add Syllabus Document'}
              </h3>
              <button
                onClick={() => {
                  setIsAddSyllabusOpen(false);
                  setEditingSyllabus(null);
                }}
                className="p-1 rounded text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveSyllabus} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Programme Framework *
                </label>
                <select
                  value={sylProgramme}
                  onChange={e => setSylProgramme(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                >
                  <option value="B.Sc. (Honours)" className="bg-slate-900 text-white">B.Sc. (Honours) — 3 Year</option>
                  <option value="B.Sc. (Honours with Research)" className="bg-slate-900 text-white">B.Sc. (Honours with Research) — 4 Year</option>
                  <option value="FYUGP Common" className="bg-slate-900 text-white">FYUGP Common / NEP Exit Regulations</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Course Title *
                </label>
                <input
                  type="text"
                  required
                  value={sylTitle}
                  onChange={e => setSylTitle(e.target.value)}
                  placeholder="e.g. B.Sc. (Honours) 3-Year Curriculum Framework"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">
                    Course Code *
                  </label>
                  <input
                    type="text"
                    required
                    value={sylCode}
                    onChange={e => setSylCode(e.target.value)}
                    placeholder="NEP-FYUGP-3YR"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">
                    Credits *
                  </label>
                  <input
                    type="number"
                    required
                    value={sylCredits}
                    onChange={e => setSylCredits(Number(e.target.value))}
                    placeholder="120"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">
                    Semester Track *
                  </label>
                  <input
                    type="text"
                    required
                    value={sylSemester}
                    onChange={e => setSylSemester(e.target.value)}
                    placeholder="Semesters I to VI"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Attach Curriculum PDF
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={sylFileName}
                    onChange={e => setSylFileName(e.target.value)}
                    placeholder="Filename or upload PDF"
                    className="flex-1 px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                  <label className="px-3 py-2 rounded-xl bg-emerald-600/20 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center gap-1 cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload</span>
                    <input type="file" accept=".pdf" onChange={handleSyllabusFileUpload} className="hidden" />
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setIsAddSyllabusOpen(false);
                    setEditingSyllabus(null);
                  }}
                  className="px-4 py-1.5 rounded-xl bg-white/5 text-xs text-slate-300 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white shadow-lg shadow-blue-600/30 cursor-pointer"
                >
                  {editingSyllabus ? 'Save Updates' : 'Add Syllabus'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CALENDAR MODAL */}
      {(isAddCalOpen || editingCal) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-lg rounded-2xl bg-slate-900 border border-blue-500/40 p-6 shadow-2xl space-y-4 text-slate-100">
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Calendar className="w-4 h-4 text-blue-400" />
                {editingCal ? 'Edit Calendar Milestone' : 'Add Calendar Milestone'}
              </h3>
              <button
                onClick={() => {
                  setIsAddCalOpen(false);
                  setEditingCal(null);
                }}
                className="p-1 rounded text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveCalendar} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Event Name *
                </label>
                <input
                  type="text"
                  required
                  value={calEvent}
                  onChange={e => setCalEvent(e.target.value)}
                  placeholder="e.g. End Semester Theory Examinations"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">
                    Start Date *
                  </label>
                  <input
                    type="text"
                    required
                    value={calStart}
                    onChange={e => setCalStart(e.target.value)}
                    placeholder="November 20, 2026"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">
                    End Date
                  </label>
                  <input
                    type="text"
                    value={calEnd}
                    onChange={e => setCalEnd(e.target.value)}
                    placeholder="December 10, 2026"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">
                    Category
                  </label>
                  <input
                    type="text"
                    value={calCategory}
                    onChange={e => setCalCategory(e.target.value)}
                    placeholder="Academic / Examination / Vacation"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">
                    Semester / Target
                  </label>
                  <input
                    type="text"
                    value={calSemester}
                    onChange={e => setCalSemester(e.target.value)}
                    placeholder="e.g. All Semesters, Sem III & V"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setIsAddCalOpen(false);
                    setEditingCal(null);
                  }}
                  className="px-4 py-1.5 rounded-xl bg-white/5 text-xs text-slate-300 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white shadow-lg shadow-blue-600/30 cursor-pointer"
                >
                  {editingCal ? 'Save Updates' : 'Add Calendar Item'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE MODAL */}
      {itemToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-md rounded-2xl bg-slate-900 border border-rose-500/40 p-6 shadow-2xl space-y-4 text-slate-100">
            <div className="flex items-center gap-3 text-rose-400">
              <AlertCircle className="w-6 h-6" />
              <h3 className="text-base font-bold text-white">Confirm Removal</h3>
            </div>
            <p className="text-xs text-slate-300">
              Are you sure you want to remove <strong className="text-white">"{itemToDelete.name}"</strong>?
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setItemToDelete(null)}
                className="px-4 py-1.5 rounded-xl bg-white/5 text-xs text-slate-300 hover:text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-xs font-bold text-white cursor-pointer"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
