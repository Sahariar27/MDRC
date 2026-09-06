import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { AdmissionNotification, ResearchProject } from '../../types';
import {
  GraduationCap,
  Microscope,
  Plus,
  Trash2,
  Edit2,
  ExternalLink,
  Download,
  Calendar,
  DollarSign,
  User,
  Building2,
  Check,
  X,
  AlertCircle
} from 'lucide-react';

interface AdmissionsResearchManagerProps {
  showNotification: (msg: string) => void;
}

export const AdmissionsResearchManager: React.FC<AdmissionsResearchManagerProps> = ({ showNotification }) => {
  const {
    admissions,
    addAdmission,
    updateAdmission,
    deleteAdmission,
    researchProjects,
    addResearchProject,
    updateResearchProject,
    deleteResearchProject,
    departments
  } = useData();

  const [activeTab, setActiveTab] = useState<'admissions' | 'research'>('admissions');

  // Admission modal & form
  const [isAddAdmOpen, setIsAddAdmOpen] = useState(false);
  const [editingAdm, setEditingAdm] = useState<AdmissionNotification | null>(null);
  const [admTitle, setAdmTitle] = useState('');
  const [admEligibility, setAdmEligibility] = useState('');
  const [admDeadline, setAdmDeadline] = useState('');
  const [admStatus, setAdmStatus] = useState<'open' | 'closed' | 'upcoming'>('open');
  const [admLink, setAdmLink] = useState('');
  const [admProspectus, setAdmProspectus] = useState('');

  // Research modal & form
  const [isAddResOpen, setIsAddResOpen] = useState(false);
  const [editingRes, setEditingRes] = useState<ResearchProject | null>(null);
  const [resTitle, setResTitle] = useState('');
  const [resInvestigator, setResInvestigator] = useState('');
  const [resDept, setResDept] = useState(departments[0]?.name || 'Department of Botany');
  const [resAgency, setResAgency] = useState('DST-SERB / University Seed Grant');
  const [resGrant, setResGrant] = useState('₹ 35,00,000');
  const [resDuration, setResDuration] = useState('2025–2028');
  const [resStatus, setResStatus] = useState<'Ongoing' | 'Completed' | 'Approved'>('Ongoing');

  // Delete
  const [itemToDelete, setItemToDelete] = useState<{ type: 'admission' | 'research'; id: string; name: string } | null>(null);

  // Handle Admission save
  const handleSaveAdmission = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!admTitle.trim() || !admDeadline.trim()) return;

    const payload = {
      title: admTitle.trim(),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      eligibility: admEligibility.trim(),
      deadline: admDeadline.trim(),
      status: admStatus,
      link: admLink.trim(),
      prospectusName: admProspectus.trim()
    };

    const targetAdm = editingAdm;
    const isEditing = !!targetAdm;
    const title = admTitle.trim();

    // Close modal and reset form immediately
    setEditingAdm(null);
    setIsAddAdmOpen(false);
    setAdmTitle('');
    setAdmEligibility('');
    setAdmDeadline('');
    setAdmStatus('open');
    setAdmLink('');
    setAdmProspectus('');

    try {
      if (isEditing && targetAdm) {
        await updateAdmission(targetAdm.id, payload);
        showNotification(`Updated admission notice: ${title}`);
      } else {
        await addAdmission(payload);
        showNotification(`Added admission notice: ${title}`);
      }
    } catch (err) {
      console.error('Failed to save admission:', err);
      showNotification('Failed to save admission notice.');
    }
  };

  // Handle Research save
  const handleSaveResearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resTitle.trim() || !resInvestigator.trim()) return;

    const payload = {
      title: resTitle.trim(),
      investigator: resInvestigator.trim(),
      department: resDept,
      fundingAgency: resAgency.trim(),
      grantAmount: resGrant.trim(),
      duration: resDuration.trim(),
      status: resStatus
    };

    const targetRes = editingRes;
    const isEditing = !!targetRes;
    const title = resTitle.trim();

    // Close modal and reset form immediately
    setEditingRes(null);
    setIsAddResOpen(false);
    setResTitle('');
    setResInvestigator('');
    setResAgency('DST-SERB / University Seed Grant');
    setResGrant('₹ 35,00,000');
    setResDuration('2025–2028');
    setResStatus('Ongoing');

    try {
      if (isEditing && targetRes) {
        await updateResearchProject(targetRes.id, payload);
        showNotification(`Updated research project: ${title}`);
      } else {
        await addResearchProject(payload);
        showNotification(`Added research project: ${title}`);
      }
    } catch (err) {
      console.error('Failed to save research project:', err);
      showNotification('Failed to save research project.');
    }
  };

  const confirmDelete = async () => {
    if (!itemToDelete) return;
    const target = { ...itemToDelete };
    setItemToDelete(null);

    try {
      if (target.type === 'admission') {
        await deleteAdmission(target.id);
        showNotification(`Deleted admission: ${target.name}`);
      } else {
        await deleteResearchProject(target.id);
        showNotification(`Deleted project: ${target.name}`);
      }
    } catch (err) {
      console.error('Failed to delete item:', err);
      showNotification('Failed to delete item.');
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
                Admissions & Research Projects
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Admissions & Sponsored Research Manager
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Manage admission announcements, eligibility guidelines, research grants, and investigator portfolios.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {activeTab === 'admissions' ? (
              <button
                onClick={() => {
                  setEditingAdm(null);
                  setAdmTitle('');
                  setAdmEligibility('');
                  setAdmDeadline('');
                  setAdmStatus('open');
                  setAdmLink('');
                  setAdmProspectus('');
                  setIsAddAdmOpen(true);
                }}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-lg shadow-blue-600/30 flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Admission Notice</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  setEditingRes(null);
                  setResTitle('');
                  setResInvestigator('');
                  setResAgency('DST-SERB / University Seed Grant');
                  setResGrant('₹ 35,00,000');
                  setResDuration('2025–2028');
                  setResStatus('Ongoing');
                  setIsAddResOpen(true);
                }}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-lg shadow-blue-600/30 flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Research Project</span>
              </button>
            )}
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-2 pt-6">
          <button
            onClick={() => setActiveTab('admissions')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'admissions'
                ? 'bg-blue-600 text-white'
                : 'bg-white/[0.04] text-slate-400 hover:text-white'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Admissions ({admissions.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('research')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'research'
                ? 'bg-blue-600 text-white'
                : 'bg-white/[0.04] text-slate-400 hover:text-white'
            }`}
          >
            <Microscope className="w-3.5 h-3.5" />
            <span>Research Projects ({researchProjects.length})</span>
          </button>
        </div>
      </div>

      {/* ADMISSIONS TAB */}
      {activeTab === 'admissions' && (
        <div className="space-y-4">
          {admissions.map(adm => (
            <div
              key={adm.id}
              className="p-5 rounded-2xl bg-slate-900/70 border border-white/[0.08] hover:border-white/[0.14] transition-all shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1.5 min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                    adm.status === 'open'
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      : adm.status === 'upcoming'
                      ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                      : 'bg-slate-700/40 text-slate-400'
                  }`}>
                    {adm.status}
                  </span>
                  <h4 className="text-sm sm:text-base font-bold text-white tracking-tight">
                    {adm.title}
                  </h4>
                </div>
                <p className="text-xs text-slate-300">
                  Eligibility: {adm.eligibility}
                </p>
                <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-400 pt-1">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-slate-500" />
                    Last Date: {adm.deadline}
                  </span>
                  {adm.prospectusName && (
                    <span className="text-blue-400 flex items-center gap-1">
                      <Download className="w-3 h-3" />
                      Prospectus: {adm.prospectusName}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2 self-end md:self-auto flex-shrink-0">
                <button
                  onClick={() => {
                    setEditingAdm(adm);
                    setAdmTitle(adm.title);
                    setAdmEligibility(adm.eligibility);
                    setAdmDeadline(adm.deadline);
                    setAdmStatus(adm.status);
                    setAdmLink(adm.link || '');
                    setAdmProspectus(adm.prospectusName || '');
                  }}
                  className="p-2 rounded-xl bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 transition-colors cursor-pointer"
                  title="Edit Admission"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setItemToDelete({ type: 'admission', id: adm.id, name: adm.title })}
                  className="p-2 rounded-xl bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 transition-colors cursor-pointer"
                  title="Delete Admission"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* RESEARCH TAB */}
      {activeTab === 'research' && (
        <div className="space-y-4">
          {researchProjects.map(project => (
            <div
              key={project.id}
              className="p-5 rounded-2xl bg-slate-900/70 border border-white/[0.08] hover:border-white/[0.14] transition-all shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1.5 min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                    project.status === 'Ongoing'
                      ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                      : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  }`}>
                    {project.status}
                  </span>
                  <h4 className="text-sm sm:text-base font-bold text-white tracking-tight">
                    {project.title}
                  </h4>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300">
                  <span className="flex items-center gap-1 font-semibold text-white">
                    <User className="w-3.5 h-3.5 text-blue-400" />
                    PI: {project.investigator}
                  </span>
                  <span>•</span>
                  <span>{project.department}</span>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-400 pt-1">
                  {project.grantAmount && (
                    <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                      <DollarSign className="w-3 h-3" />
                      Grant: {project.grantAmount}
                    </span>
                  )}
                  <span>Funding: {project.fundingAgency}</span>
                  <span>Duration: {project.duration}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 self-end md:self-auto flex-shrink-0">
                <button
                  onClick={() => {
                    setEditingRes(project);
                    setResTitle(project.title);
                    setResInvestigator(project.investigator);
                    setResDept(project.department);
                    setResAgency(project.fundingAgency);
                    setResGrant(project.grantAmount || '');
                    setResDuration(project.duration);
                    setResStatus(project.status);
                  }}
                  className="p-2 rounded-xl bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 transition-colors cursor-pointer"
                  title="Edit Research Project"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setItemToDelete({ type: 'research', id: project.id, name: project.title })}
                  className="p-2 rounded-xl bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 transition-colors cursor-pointer"
                  title="Delete Research Project"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ADMISSION MODAL */}
      {(isAddAdmOpen || editingAdm) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-lg rounded-2xl bg-slate-900 border border-blue-500/40 p-6 shadow-2xl space-y-4 text-slate-100">
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-blue-400" />
                {editingAdm ? 'Edit Admission Notice' : 'Add Admission Notice'}
              </h3>
              <button
                onClick={() => {
                  setIsAddAdmOpen(false);
                  setEditingAdm(null);
                }}
                className="p-1 rounded text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveAdmission} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Programme Title *</label>
                <input
                  type="text"
                  required
                  value={admTitle}
                  onChange={e => setAdmTitle(e.target.value)}
                  placeholder="e.g. B.Sc. (Honours with Research) Admission 2026-27"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Eligibility Criteria</label>
                <input
                  type="text"
                  value={admEligibility}
                  onChange={e => setAdmEligibility(e.target.value)}
                  placeholder="e.g. 10+2 with Science (PCM/PCB), Min 55% marks"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Last Date / Deadline *</label>
                  <input
                    type="text"
                    required
                    value={admDeadline}
                    onChange={e => setAdmDeadline(e.target.value)}
                    placeholder="July 25, 2026"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Status</label>
                  <select
                    value={admStatus}
                    onChange={e => setAdmStatus(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                  >
                    <option value="open" className="bg-slate-900 text-white">Open</option>
                    <option value="upcoming" className="bg-slate-900 text-white">Upcoming</option>
                    <option value="closed" className="bg-slate-900 text-white">Closed</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Application Portal Link</label>
                  <input
                    type="url"
                    value={admLink}
                    onChange={e => setAdmLink(e.target.value)}
                    placeholder="https://nagalanduniversity.ac.in/admissions"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Prospectus PDF Filename</label>
                  <input
                    type="text"
                    value={admProspectus}
                    onChange={e => setAdmProspectus(e.target.value)}
                    placeholder="MDRC_Prospectus_2026.pdf"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setIsAddAdmOpen(false);
                    setEditingAdm(null);
                  }}
                  className="px-4 py-1.5 rounded-xl bg-white/5 text-xs text-slate-300 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white shadow-lg shadow-blue-600/30 cursor-pointer"
                >
                  {editingAdm ? 'Save Updates' : 'Publish Notice'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* RESEARCH MODAL */}
      {(isAddResOpen || editingRes) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-lg rounded-2xl bg-slate-900 border border-blue-500/40 p-6 shadow-2xl space-y-4 text-slate-100">
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Microscope className="w-4 h-4 text-blue-400" />
                {editingRes ? 'Edit Research Project' : 'Add Research Project'}
              </h3>
              <button
                onClick={() => {
                  setIsAddResOpen(false);
                  setEditingRes(null);
                }}
                className="p-1 rounded text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveResearch} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Project Title *</label>
                <input
                  type="text"
                  required
                  value={resTitle}
                  onChange={e => setResTitle(e.target.value)}
                  placeholder="e.g. Phytochemical Profiling of Medicinal Flora in Nagaland"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Principal Investigator *</label>
                  <input
                    type="text"
                    required
                    value={resInvestigator}
                    onChange={e => setResInvestigator(e.target.value)}
                    placeholder="Prof. / Dr. ..."
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Department</label>
                  <select
                    value={resDept}
                    onChange={e => setResDept(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                  >
                    {departments.map(d => (
                      <option key={d.id} value={d.name} className="bg-slate-900 text-white">{d.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Funding Agency</label>
                  <input
                    type="text"
                    value={resAgency}
                    onChange={e => setResAgency(e.target.value)}
                    placeholder="DST-SERB, DBT, CSIR"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Grant Amount</label>
                  <input
                    type="text"
                    value={resGrant}
                    onChange={e => setResGrant(e.target.value)}
                    placeholder="₹ 50.0 Lakhs"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Duration</label>
                  <input
                    type="text"
                    value={resDuration}
                    onChange={e => setResDuration(e.target.value)}
                    placeholder="2025–2028"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Project Status</label>
                <select
                  value={resStatus}
                  onChange={e => setResStatus(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                >
                  <option value="Ongoing" className="bg-slate-900 text-white">Ongoing</option>
                  <option value="Completed" className="bg-slate-900 text-white">Completed</option>
                  <option value="Approved" className="bg-slate-900 text-white">Approved</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setIsAddResOpen(false);
                    setEditingRes(null);
                  }}
                  className="px-4 py-1.5 rounded-xl bg-white/5 text-xs text-slate-300 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white shadow-lg shadow-blue-600/30 cursor-pointer"
                >
                  {editingRes ? 'Save Project' : 'Add Project'}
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
              Are you sure you want to delete <strong className="text-white">"{itemToDelete.name}"</strong>?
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
