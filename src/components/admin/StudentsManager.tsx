import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { StudentRepresentative, StudentInfo } from '../../types';
import {
  Users,
  UserCheck,
  Plus,
  Trash2,
  Edit2,
  Search,
  Filter,
  Check,
  X,
  ShieldAlert,
  GraduationCap,
  Mail,
  Phone,
  BookOpen,
  Calendar,
  Building2,
  FileSpreadsheet,
  BadgeCheck,
  Award,
  Image as ImageIcon,
  MessageSquare,
  Upload
} from 'lucide-react';

interface StudentsManagerProps {
  showNotification: (msg: string) => void;
  defaultSubTab?: 'representatives' | 'info';
}

const DEPARTMENTS = [
  'All Departments',
  'Botany',
  'Chemistry',
  'Mathematics',
  'Physics',
  'Zoology',
  'English',
  'General Administration'
];

const PROGRAMMES = [
  'All Programmes',
  'B.Sc. (Honours)',
  'B.Sc. (Honours with Research)',
  'Ph.D. Research',
  'Diploma'
];

export const StudentsManager: React.FC<StudentsManagerProps> = ({
  showNotification,
  defaultSubTab = 'representatives'
}) => {
  const {
    studentRepresentatives = [],
    addStudentRepresentative,
    updateStudentRepresentative,
    deleteStudentRepresentative,
    studentInfoList = [],
    addStudentInfo,
    updateStudentInfo,
    deleteStudentInfo
  } = useData();

  const [activeSubTab, setActiveSubTab] = useState<'representatives' | 'info'>(defaultSubTab);

  // Search & Filter
  const [repSearchQuery, setRepSearchQuery] = useState('');
  const [repDeptFilter, setRepDeptFilter] = useState('All Departments');

  const [infoSearchQuery, setInfoSearchQuery] = useState('');
  const [infoDeptFilter, setInfoDeptFilter] = useState('All Departments');
  const [infoProgFilter, setInfoProgFilter] = useState('All Programmes');

  // --- Representatives Modal State ---
  const [isRepModalOpen, setIsRepModalOpen] = useState(false);
  const [editingRep, setEditingRep] = useState<StudentRepresentative | null>(null);
  const [repName, setRepName] = useState('');
  const [repRole, setRepRole] = useState('Student Representative');
  const [repDepartment, setRepDepartment] = useState('Botany');
  const [repBatch, setRepBatch] = useState('2024 - 2028');
  const [repEmail, setRepEmail] = useState('');
  const [repPhone, setRepPhone] = useState('');
  const [repPhotoUrl, setRepPhotoUrl] = useState('');
  const [repMessage, setRepMessage] = useState('');
  const [repStatus, setRepStatus] = useState<'active' | 'former'>('active');
  const [repToDelete, setRepToDelete] = useState<StudentRepresentative | null>(null);

  // --- Student Info Modal State ---
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);
  const [editingInfo, setEditingInfo] = useState<StudentInfo | null>(null);
  const [infoName, setInfoName] = useState('');
  const [infoRollNumber, setInfoRollNumber] = useState('');
  const [infoDepartment, setInfoDepartment] = useState('Botany');
  const [infoProgramme, setInfoProgramme] = useState('B.Sc. (Honours)');
  const [infoSemester, setInfoSemester] = useState('Semester I');
  const [infoEmail, setInfoEmail] = useState('');
  const [infoPhone, setInfoPhone] = useState('');
  const [infoStatus, setInfoStatus] = useState<'Enrolled' | 'Graduated' | 'On Leave'>('Enrolled');
  const [infoNotes, setInfoNotes] = useState('');
  const [infoToDelete, setInfoToDelete] = useState<StudentInfo | null>(null);

  // --- Representative Handlers ---
  const handleOpenAddRep = () => {
    setEditingRep(null);
    setRepName('');
    setRepRole('Student Representative');
    setRepDepartment('Botany');
    setRepBatch('2024 - 2028');
    setRepEmail('');
    setRepPhone('');
    setRepPhotoUrl('');
    setRepMessage('');
    setRepStatus('active');
    setIsRepModalOpen(true);
  };

  const handleOpenEditRep = (rep: StudentRepresentative) => {
    setEditingRep(rep);
    setRepName(rep.name);
    setRepRole(rep.role);
    setRepDepartment(rep.department);
    setRepBatch(rep.batch || rep.batchOrSemester || '');
    setRepEmail(rep.email || '');
    setRepPhone(rep.phone || '');
    setRepPhotoUrl(rep.photoUrl || '');
    setRepMessage(rep.message || rep.bio || '');
    setRepStatus(rep.status || 'active');
    setIsRepModalOpen(true);
  };

  const handlePhotoFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      showNotification('Image size exceeds 2MB limit. Please choose a smaller image.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setRepPhotoUrl(reader.result);
        showNotification('Photo loaded successfully.');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveRep = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!repName.trim() || !repRole.trim()) return;

    try {
      const repData: Omit<StudentRepresentative, 'id'> = {
        name: repName.trim(),
        role: repRole.trim(),
        department: repDepartment,
        batch: repBatch.trim(),
        batchOrSemester: repBatch.trim(),
        email: repEmail.trim() || undefined,
        phone: repPhone.trim() || undefined,
        photoUrl: repPhotoUrl.trim() || undefined,
        message: repMessage.trim() || undefined,
        bio: repMessage.trim() || undefined,
        status: repStatus
      };

      if (editingRep) {
        await updateStudentRepresentative(editingRep.id, repData);
        showNotification(`Updated student representative ${repName.trim()}.`);
      } else {
        await addStudentRepresentative(repData);
        showNotification(`Added new student representative ${repName.trim()}.`);
      }
      setIsRepModalOpen(false);
    } catch (err) {
      console.error(err);
      showNotification('Failed to save student representative.');
    }
  };

  const handleConfirmDeleteRep = async () => {
    if (!repToDelete) return;
    try {
      await deleteStudentRepresentative(repToDelete.id);
      showNotification(`Deleted student representative ${repToDelete.name}.`);
      setRepToDelete(null);
    } catch (err) {
      console.error(err);
      showNotification('Failed to delete representative.');
    }
  };

  // --- Student Info Handlers ---
  const handleOpenAddInfo = () => {
    setEditingInfo(null);
    setInfoName('');
    const randomRoll = `NU/MDRC/${new Date().getFullYear()}/${String(Math.floor(10 + Math.random() * 90))}`;
    setInfoRollNumber(randomRoll);
    setInfoDepartment('Botany');
    setInfoProgramme('B.Sc. (Honours)');
    setInfoSemester('Semester I');
    setInfoEmail('');
    setInfoPhone('');
    setInfoStatus('Enrolled');
    setInfoNotes('');
    setIsInfoModalOpen(true);
  };

  const handleOpenEditInfo = (info: StudentInfo) => {
    setEditingInfo(info);
    setInfoName(info.name);
    setInfoRollNumber(info.rollNumber);
    setInfoDepartment(info.department);
    setInfoProgramme(info.programme);
    setInfoSemester(info.semester);
    setInfoEmail(info.email || '');
    setInfoPhone(info.phone || '');
    setInfoStatus(info.status);
    setInfoNotes(info.notes || '');
    setIsInfoModalOpen(true);
  };

  const handleSaveInfo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!infoName.trim() || !infoRollNumber.trim()) return;

    try {
      const infoData: Omit<StudentInfo, 'id'> = {
        name: infoName.trim(),
        rollNumber: infoRollNumber.trim().toUpperCase(),
        department: infoDepartment,
        programme: infoProgramme,
        semester: infoSemester.trim(),
        email: infoEmail.trim() || undefined,
        phone: infoPhone.trim() || undefined,
        status: infoStatus,
        notes: infoNotes.trim() || undefined
      };

      if (editingInfo) {
        await updateStudentInfo(editingInfo.id, infoData);
        showNotification(`Updated record for student ${infoName.trim()}.`);
      } else {
        await addStudentInfo(infoData);
        showNotification(`Added new student ${infoName.trim()} to directory.`);
      }
      setIsInfoModalOpen(false);
    } catch (err) {
      console.error(err);
      showNotification('Failed to save student record.');
    }
  };

  const handleConfirmDeleteInfo = async () => {
    if (!infoToDelete) return;
    try {
      await deleteStudentInfo(infoToDelete.id);
      showNotification(`Deleted record for student ${infoToDelete.name}.`);
      setInfoToDelete(null);
    } catch (err) {
      console.error(err);
      showNotification('Failed to delete student record.');
    }
  };

  // Filtered Representatives
  const filteredReps = studentRepresentatives.filter(rep => {
    const matchesSearch =
      rep.name.toLowerCase().includes(repSearchQuery.toLowerCase()) ||
      rep.role.toLowerCase().includes(repSearchQuery.toLowerCase()) ||
      (rep.email && rep.email.toLowerCase().includes(repSearchQuery.toLowerCase()));
    const matchesDept = repDeptFilter === 'All Departments' || rep.department === repDeptFilter;
    return matchesSearch && matchesDept;
  });

  // Filtered Student Info
  const filteredInfo = studentInfoList.filter(info => {
    const matchesSearch =
      info.name.toLowerCase().includes(infoSearchQuery.toLowerCase()) ||
      info.rollNumber.toLowerCase().includes(infoSearchQuery.toLowerCase()) ||
      (info.email && info.email.toLowerCase().includes(infoSearchQuery.toLowerCase()));
    const matchesDept = infoDeptFilter === 'All Departments' || info.department === infoDeptFilter;
    const matchesProg = infoProgFilter === 'All Programmes' || info.programme === infoProgFilter;
    return matchesSearch && matchesDept && matchesProg;
  });

  // Quick export CSV helper
  const handleExportCSV = () => {
    const headers = 'Name,Roll Number,Department,Programme,Semester,Status,Email,Phone\n';
    const rows = studentInfoList.map(s => 
      `"${s.name}","${s.rollNumber}","${s.department}","${s.programme}","${s.semester}","${s.status}","${s.email || ''}","${s.phone || ''}"`
    ).join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `MDRC_Students_Directory_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showNotification('Student directory CSV exported.');
  };

  return (
    <div className="space-y-6">
      {/* Top Header & Sub-Tab Switcher */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <UserCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                Students Management System
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Add, modify, remove, and manage student representatives and student directory information.
              </p>
            </div>
          </div>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-black/40 border border-white/10 self-start md:self-auto">
          <button
            onClick={() => setActiveSubTab('representatives')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all flex items-center gap-2 cursor-pointer ${
              activeSubTab === 'representatives'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>Student Representatives ({studentRepresentatives.length})</span>
          </button>
          <button
            onClick={() => setActiveSubTab('info')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all flex items-center gap-2 cursor-pointer ${
              activeSubTab === 'info'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Student Info Directory ({studentInfoList.length})</span>
          </button>
        </div>
      </div>

      {/* ================================================================ */}
      {/* SECTION 1: STUDENT REPRESENTATIVES */}
      {/* ================================================================ */}
      {activeSubTab === 'representatives' && (
        <div className="space-y-4">
          {/* Controls */}
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search representatives..."
                  value={repSearchQuery}
                  onChange={(e) => setRepSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <select
                value={repDeptFilter}
                onChange={(e) => setRepDeptFilter(e.target.value)}
                className="px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-indigo-500"
              >
                {DEPARTMENTS.map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            <button
              onClick={handleOpenAddRep}
              className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Student Representative</span>
            </button>
          </div>

          {/* Grid of Representatives */}
          {filteredReps.length === 0 ? (
            <div className="text-center py-12 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
              <Users className="w-8 h-8 text-slate-600 mx-auto mb-2" />
              <p className="text-sm font-semibold text-slate-300">No student representatives found</p>
              <p className="text-xs text-slate-500 mt-1">Add a new representative or clear your search filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredReps.map((rep) => (
                <div
                  key={rep.id}
                  className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.08] hover:border-indigo-500/40 transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 text-[10px] font-bold tracking-wide uppercase">
                          {rep.role}
                        </span>
                        <h4 className="text-sm font-bold text-white mt-1.5">
                          {rep.name}
                        </h4>
                      </div>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        rep.status === 'former'
                          ? 'bg-slate-700 text-slate-300'
                          : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      }`}>
                        {rep.status === 'former' ? 'Former' : 'Active'}
                      </span>
                    </div>

                    <div className="space-y-1 text-xs text-slate-400 pt-1">
                      <p className="flex items-center gap-1.5 text-slate-300">
                        <Building2 className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
                        <span>Department: <strong className="text-white">{rep.department}</strong></span>
                      </p>
                      <p className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
                        <span>Batch: {rep.batch || rep.batchOrSemester || 'N/A'}</span>
                      </p>
                      {rep.email && (
                        <p className="flex items-center gap-1.5 truncate">
                          <Mail className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
                          <span className="truncate">{rep.email}</span>
                        </p>
                      )}
                      {rep.phone && (
                        <p className="flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
                          <span>{rep.phone}</span>
                        </p>
                      )}
                    </div>

                    {/* Photo & Message Status Indicators */}
                    <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px]">
                      {rep.photoUrl ? (
                        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-300 border border-blue-500/20">
                          <ImageIcon className="w-3 h-3 text-blue-400" />
                          <span>Photo set</span>
                        </div>
                      ) : (
                        <span className="text-[10px] text-slate-500 italic">No photo (clean full-width layout)</span>
                      )}

                      {(rep.message || rep.bio) ? (
                        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                          <MessageSquare className="w-3 h-3 text-emerald-400" />
                          <span>Message set</span>
                        </div>
                      ) : (
                        <span className="text-[10px] text-slate-500 italic">• No message</span>
                      )}
                    </div>

                    {(rep.message || rep.bio) && (
                      <p className="text-xs text-slate-400 italic bg-black/20 p-2.5 rounded-xl border border-white/[0.04]">
                        "{(rep.message || rep.bio)}"
                      </p>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-end gap-2 pt-3 border-t border-white/[0.06]">
                    <button
                      onClick={() => handleOpenEditRep(rep)}
                      className="px-2.5 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white border border-white/[0.06] text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <Edit2 className="w-3.5 h-3.5 text-slate-400" />
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => setRepToDelete(rep)}
                      className="p-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 transition-colors cursor-pointer"
                      title="Delete Representative"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ================================================================ */}
      {/* SECTION 2: STUDENT INFO DIRECTORY */}
      {/* ================================================================ */}
      {activeSubTab === 'info' && (
        <div className="space-y-4">
          {/* Controls */}
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search by name, roll no, email..."
                  value={infoSearchQuery}
                  onChange={(e) => setInfoSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <select
                value={infoDeptFilter}
                onChange={(e) => setInfoDeptFilter(e.target.value)}
                className="px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-indigo-500"
              >
                {DEPARTMENTS.map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>

              <select
                value={infoProgFilter}
                onChange={(e) => setInfoProgFilter(e.target.value)}
                className="px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-indigo-500"
              >
                {PROGRAMMES.map(p => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleExportCSV}
                className="px-3 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white border border-white/[0.08] text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                title="Download CSV"
              >
                <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" />
                <span>Export CSV</span>
              </button>
              <button
                onClick={handleOpenAddInfo}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Student Record</span>
              </button>
            </div>
          </div>

          {/* Table of Student Info */}
          {filteredInfo.length === 0 ? (
            <div className="text-center py-12 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
              <GraduationCap className="w-8 h-8 text-slate-600 mx-auto mb-2" />
              <p className="text-sm font-semibold text-slate-300">No student records found</p>
              <p className="text-xs text-slate-500 mt-1">Add a new student or adjust your search parameters.</p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-white/[0.01]">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-white/[0.08] bg-black/40 text-slate-400 font-bold uppercase tracking-wider text-[11px]">
                    <th className="p-3.5">Roll No / ID</th>
                    <th className="p-3.5">Student Name</th>
                    <th className="p-3.5">Department</th>
                    <th className="p-3.5">Programme & Sem</th>
                    <th className="p-3.5">Contact</th>
                    <th className="p-3.5">Status</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.04]">
                  {filteredInfo.map((info) => (
                    <tr key={info.id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="p-3.5 font-mono text-indigo-300 font-semibold whitespace-nowrap">
                        {info.rollNumber}
                      </td>
                      <td className="p-3.5 font-semibold text-white whitespace-nowrap">
                        {info.name}
                      </td>
                      <td className="p-3.5 text-slate-300 whitespace-nowrap">
                        {info.department}
                      </td>
                      <td className="p-3.5 text-slate-300 whitespace-nowrap">
                        <div>{info.programme}</div>
                        <div className="text-slate-500 text-[11px]">{info.semester}</div>
                      </td>
                      <td className="p-3.5 text-slate-400 whitespace-nowrap">
                        {info.email && <div className="text-slate-300">{info.email}</div>}
                        {info.phone && <div className="text-slate-500 text-[11px]">{info.phone}</div>}
                        {!info.email && !info.phone && <span className="text-slate-600">—</span>}
                      </td>
                      <td className="p-3.5 whitespace-nowrap">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          info.status === 'Enrolled'
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : info.status === 'Graduated'
                            ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                            : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                        }`}>
                          {info.status}
                        </span>
                      </td>
                      <td className="p-3.5 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleOpenEditInfo(info)}
                            className="p-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white border border-white/[0.06] transition-colors cursor-pointer"
                            title="Edit Record"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setInfoToDelete(info)}
                            className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 transition-colors cursor-pointer"
                            title="Delete Record"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* --- MODAL: Add / Edit Representative --- */}
      {isRepModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md overflow-hidden animate-in fade-in"
          onClick={() => setIsRepModalOpen(false)}
        >
          <div 
            className="w-full max-w-xl max-h-[90vh] bg-slate-900 border border-white/15 rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-slate-900/95 backdrop-blur-sm flex-shrink-0">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Award className="w-4 h-4 text-indigo-400" />
                <span>{editingRep ? 'Modify Student Representative' : 'Add Student Representative'}</span>
              </h3>
              <button
                type="button"
                onClick={() => setIsRepModalOpen(false)}
                className="px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                title="Cancel and close"
              >
                <X className="w-4 h-4" />
                <span className="hidden sm:inline">Close</span>
              </button>
            </div>

            {/* Scrollable Form Body */}
            <form onSubmit={handleSaveRep} className="flex flex-col flex-1 overflow-hidden">
              <div className="p-5 sm:p-6 overflow-y-auto space-y-4 flex-1 scrollbar-thin">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Bendangsenla Jamir"
                      value={repName}
                      onChange={(e) => setRepName(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1">
                      Role / Designation *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. General Secretary, Batch Representative"
                      value={repRole}
                      onChange={(e) => setRepRole(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1">
                      Department
                    </label>
                    <select
                      value={repDepartment}
                      onChange={(e) => setRepDepartment(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-indigo-500"
                    >
                      {DEPARTMENTS.filter(d => d !== 'All Departments').map(d => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1">
                      Batch / Session
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 2024 - 2028"
                      value={repBatch}
                      onChange={(e) => setRepBatch(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="student@nagalanduniversity.ac.in"
                      value={repEmail}
                      onChange={(e) => setRepEmail(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1">
                      Contact Phone
                    </label>
                    <input
                      type="text"
                      placeholder="+91 98765 43210"
                      value={repPhone}
                      onChange={(e) => setRepPhone(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">
                    Status
                  </label>
                  <div className="flex items-center gap-4">
                    <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                      <input
                        type="radio"
                        name="repStatus"
                        value="active"
                        checked={repStatus === 'active'}
                        onChange={() => setRepStatus('active')}
                        className="text-indigo-600 focus:ring-0 cursor-pointer"
                      />
                      <span>Active Member</span>
                    </label>
                    <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                      <input
                        type="radio"
                        name="repStatus"
                        value="former"
                        checked={repStatus === 'former'}
                        onChange={() => setRepStatus('former')}
                        className="text-indigo-600 focus:ring-0 cursor-pointer"
                      />
                      <span>Former Representative</span>
                    </label>
                  </div>
                </div>

                {/* Representative Photograph (Optional) */}
                <div className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/[0.08] space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                      <ImageIcon className="w-3.5 h-3.5 text-blue-400" />
                      <span>Official Photograph (Optional)</span>
                    </label>
                    {repPhotoUrl && (
                      <button
                        type="button"
                        onClick={() => setRepPhotoUrl('')}
                        className="text-[11px] font-bold text-rose-400 hover:text-rose-300 underline cursor-pointer"
                      >
                        Remove Photo
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-3">
                    {repPhotoUrl ? (
                      <div className="w-14 h-16 rounded-xl bg-slate-950 border border-white/20 overflow-hidden flex-shrink-0 relative shadow-md">
                        <img
                          src={repPhotoUrl}
                          alt="Representative Preview"
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    ) : (
                      <div className="w-14 h-16 rounded-xl bg-black/40 border border-dashed border-white/20 flex flex-col items-center justify-center text-slate-500 flex-shrink-0">
                        <ImageIcon className="w-4 h-4 text-slate-600 mb-1" />
                        <span className="text-[9px]">No photo</span>
                      </div>
                    )}

                    <div className="flex-1 space-y-2">
                      <input
                        type="url"
                        placeholder="Paste image URL (https://...)"
                        value={repPhotoUrl}
                        onChange={(e) => setRepPhotoUrl(e.target.value)}
                        className="w-full px-3 py-1.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                      />

                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-[11px] text-slate-300 hover:text-white cursor-pointer transition-colors">
                        <Upload className="w-3 h-3 text-blue-400" />
                        <span>Upload local image file</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handlePhotoFileUpload}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>
                  <p className="text-[10px] text-slate-400">
                    {repPhotoUrl
                      ? 'Photo is set and will display in the card on the main page.'
                      : 'No photo set. The main page will automatically adjust and display NO photo or blank spaces.'}
                  </p>
                </div>

                {/* Official Statement / Message (Optional) */}
                <div className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/[0.08] space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Official Message / Statement (Optional)</span>
                    </label>
                    {repMessage && (
                      <button
                        type="button"
                        onClick={() => setRepMessage('')}
                        className="text-[11px] font-bold text-rose-400 hover:text-rose-300 underline cursor-pointer"
                      >
                        Clear Message
                      </button>
                    )}
                  </div>
                  <textarea
                    rows={2}
                    placeholder="e.g. Committed to academic collaboration, student rights, and research innovation..."
                    value={repMessage}
                    onChange={(e) => setRepMessage(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 resize-none"
                  />
                  <p className="text-[10px] text-slate-400">
                    {repMessage.trim()
                      ? 'Message will be displayed in an italic statement box like Centre Incharge.'
                      : 'No message set. The main page will render NO quote box or blank space.'}
                  </p>
                </div>
              </div>

              {/* Sticky Action Footer */}
              <div className="flex items-center justify-between px-6 py-4 border-t border-white/10 bg-slate-950/90 backdrop-blur-sm flex-shrink-0 gap-3">
                <button
                  type="button"
                  onClick={() => setIsRepModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-slate-200 hover:text-white border border-white/10 text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer"
                >
                  <X className="w-4 h-4 text-slate-400" />
                  <span>Cancel &amp; Go Back</span>
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 active:scale-[0.98] text-white text-xs font-bold shadow-lg shadow-indigo-600/30 flex items-center gap-2 transition-all cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>{editingRep ? 'Save Changes' : 'Confirm & Add Representative'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- MODAL: Add / Edit Student Info --- */}
      {isInfoModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md overflow-hidden animate-in fade-in"
          onClick={() => setIsInfoModalOpen(false)}
        >
          <div 
            className="w-full max-w-xl max-h-[90vh] bg-slate-900 border border-white/15 rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-slate-900/95 backdrop-blur-sm flex-shrink-0">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-indigo-400" />
                <span>{editingInfo ? 'Modify Student Record' : 'Add Student to Directory'}</span>
              </h3>
              <button
                type="button"
                onClick={() => setIsInfoModalOpen(false)}
                className="px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                title="Cancel and close"
              >
                <X className="w-4 h-4" />
                <span className="hidden sm:inline">Close</span>
              </button>
            </div>

            {/* Scrollable Form Body */}
            <form onSubmit={handleSaveInfo} className="flex flex-col flex-1 overflow-hidden">
              <div className="p-5 sm:p-6 overflow-y-auto space-y-4 flex-1 scrollbar-thin">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1">
                      Student Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Tsungrosenla Longkumer"
                      value={infoName}
                      onChange={(e) => setInfoName(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1">
                      Roll Number / ID *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. NU/MDRC/2024/001"
                      value={infoRollNumber}
                      onChange={(e) => setInfoRollNumber(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white font-mono uppercase focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1">
                      Department
                    </label>
                    <select
                      value={infoDepartment}
                      onChange={(e) => setInfoDepartment(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-indigo-500"
                    >
                      {DEPARTMENTS.filter(d => d !== 'All Departments').map(d => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1">
                      Programme
                    </label>
                    <select
                      value={infoProgramme}
                      onChange={(e) => setInfoProgramme(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-indigo-500"
                    >
                      {PROGRAMMES.filter(p => p !== 'All Programmes').map(p => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1">
                      Semester / Year
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Semester II, Year 1"
                      value={infoSemester}
                      onChange={(e) => setInfoSemester(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1">
                      Enrollment Status
                    </label>
                    <select
                      value={infoStatus}
                      onChange={(e) => setInfoStatus(e.target.value as any)}
                      className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-indigo-500"
                    >
                      <option value="Enrolled">Enrolled (Active)</option>
                      <option value="Graduated">Graduated</option>
                      <option value="On Leave">On Leave</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      placeholder="student@nagalanduniversity.ac.in"
                      value={infoEmail}
                      onChange={(e) => setInfoEmail(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1">
                      Phone
                    </label>
                    <input
                      type="text"
                      placeholder="+91 98765 00000"
                      value={infoPhone}
                      onChange={(e) => setInfoPhone(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">
                    Academic Notes / Remarks (Optional)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Merit scholar, research focus area..."
                    value={infoNotes}
                    onChange={(e) => setInfoNotes(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 resize-none"
                  />
                </div>
              </div>

              {/* Sticky Action Footer */}
              <div className="flex items-center justify-between px-6 py-4 border-t border-white/10 bg-slate-950/90 backdrop-blur-sm flex-shrink-0 gap-3">
                <button
                  type="button"
                  onClick={() => setIsInfoModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-slate-200 hover:text-white border border-white/10 text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer"
                >
                  <X className="w-4 h-4 text-slate-400" />
                  <span>Cancel &amp; Go Back</span>
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 active:scale-[0.98] text-white text-xs font-bold shadow-lg shadow-indigo-600/30 flex items-center gap-2 transition-all cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>{editingInfo ? 'Save Changes' : 'Confirm & Add Student'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- CONFIRMATION: Delete Rep --- */}
      {repToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-md bg-slate-900 border border-rose-500/30 rounded-3xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-3 text-rose-400">
              <ShieldAlert className="w-6 h-6 flex-shrink-0" />
              <h3 className="text-base font-bold text-white">Delete Representative?</h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Are you sure you want to remove <strong className="text-white">{repToDelete.name}</strong> ({repToDelete.role}) from the representatives list?
            </p>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setRepToDelete(null)}
                className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDeleteRep}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shadow-lg shadow-rose-600/30 cursor-pointer"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- CONFIRMATION: Delete Student Info --- */}
      {infoToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-md bg-slate-900 border border-rose-500/30 rounded-3xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-3 text-rose-400">
              <ShieldAlert className="w-6 h-6 flex-shrink-0" />
              <h3 className="text-base font-bold text-white">Delete Student Record?</h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Are you sure you want to delete the record for <strong className="text-white">{infoToDelete.name}</strong> (Roll No: {infoToDelete.rollNumber})?
            </p>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setInfoToDelete(null)}
                className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDeleteInfo}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shadow-lg shadow-rose-600/30 cursor-pointer"
              >
                Yes, Delete Record
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
