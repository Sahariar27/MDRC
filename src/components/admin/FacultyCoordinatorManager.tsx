import React, { useState, useEffect } from 'react';
import { useData } from '../../context/DataContext';
import { FacultyMember } from '../../types';
import { uploadFileToStorage } from '../../lib/storageHelper';
import {
  Users,
  UserCheck,
  Plus,
  Trash2,
  Edit2,
  Upload,
  Mail,
  Phone,
  Building2,
  Check,
  X,
  AlertCircle
} from 'lucide-react';

interface FacultyCoordinatorManagerProps {
  showNotification: (msg: string) => void;
}

export const FacultyCoordinatorManager: React.FC<FacultyCoordinatorManagerProps> = ({ showNotification }) => {
  const {
    coordinator,
    updateCoordinator,
    facultyList,
    addFaculty,
    updateFaculty,
    deleteFaculty,
    departments
  } = useData();

  // Coordinator editing state
  const [isEditingCoord, setIsEditingCoord] = useState(false);
  const [coordName, setCoordName] = useState(coordinator.name);
  const [coordDesig, setCoordDesig] = useState(coordinator.designation);
  const [coordDept, setCoordDept] = useState(coordinator.department);
  const [coordEmail, setCoordEmail] = useState(coordinator.email);
  const [coordContact, setCoordContact] = useState(coordinator.contact || '');
  const [coordIntro, setCoordIntro] = useState(coordinator.shortIntro);
  const [coordPhoto, setCoordPhoto] = useState(coordinator.photoUrl || '');

  // Synchronize coordinator form fields with context data
  useEffect(() => {
    if (coordinator) {
      setCoordName(coordinator.name || '');
      setCoordDesig(coordinator.designation || '');
      setCoordDept(coordinator.department || '');
      setCoordEmail(coordinator.email || '');
      setCoordContact(coordinator.contact || '');
      setCoordIntro(coordinator.shortIntro || '');
      setCoordPhoto(coordinator.photoUrl || '');
    }
  }, [coordinator]);

  // Faculty state
  const [isAddFacultyOpen, setIsAddFacultyOpen] = useState(false);
  const [editingFaculty, setEditingFaculty] = useState<FacultyMember | null>(null);
  const [itemToDelete, setItemToDelete] = useState<FacultyMember | null>(null);

  // Faculty form fields
  const [facName, setFacName] = useState('');
  const [facDesig, setFacDesig] = useState('Assistant Professor');
  const [facDept, setFacDept] = useState(departments[0]?.name || 'Department of Botany');
  const [facEmail, setFacEmail] = useState('');
  const [facContact, setFacContact] = useState('');
  const [facSpec, setFacSpec] = useState('');
  const [facCategory, setFacCategory] = useState<'Center Incharge' | 'FYUGP' | 'Core Science'>('Core Science');
  const [facPhoto, setFacPhoto] = useState('');

  // Handle coordinator save
  const handleSaveCoordinator = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateCoordinator({
        name: coordName.trim(),
        designation: coordDesig.trim(),
        department: coordDept.trim(),
        email: coordEmail.trim(),
        contact: coordContact.trim(),
        shortIntro: coordIntro.trim(),
        photoUrl: coordPhoto.trim()
      });
      setIsEditingCoord(false);
      showNotification('Coordinator details updated successfully.');
    } catch (err) {
      console.error('Failed to save coordinator:', err);
      showNotification('Failed to update coordinator in Firebase.');
    }
  };

  const handleCoordPhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !e.target.files[0]) return;
    try {
      showNotification('Uploading coordinator photo...');
      const res = await uploadFileToStorage(e.target.files[0], 'coordinator', 'coordinator_photo');
      setCoordPhoto(res.url);
      await updateCoordinator({ photoUrl: res.url });
      showNotification('Coordinator photo updated in storage.');
    } catch (err) {
      console.error('Coordinator photo error:', err);
      showNotification('Failed to upload photo.');
    } finally {
      e.target.value = '';
    }
  };

  // Open faculty edit
  const handleOpenEditFaculty = (f: FacultyMember) => {
    setEditingFaculty(f);
    setFacName(f.name);
    setFacDesig(f.designation);
    setFacDept(f.department);
    setFacEmail(f.email);
    setFacContact(f.contact || '');
    setFacSpec(f.specialisation || '');
    setFacCategory(f.category || 'Core Science');
    setFacPhoto(f.photoUrl || '');
  };

  const handleSaveFaculty = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!facName.trim() || !facEmail.trim()) return;

    const payload = {
      name: facName.trim(),
      designation: facDesig.trim(),
      department: facDept,
      email: facEmail.trim(),
      contact: facContact.trim(),
      specialisation: facSpec.trim(),
      category: facCategory,
      photoUrl: facPhoto.trim()
    };

    const targetFaculty = editingFaculty;
    const isEditing = !!targetFaculty;
    const name = facName.trim();

    // Reset and dismiss immediately
    setEditingFaculty(null);
    setIsAddFacultyOpen(false);
    setFacName('');
    setFacDesig('Assistant Professor');
    setFacEmail('');
    setFacContact('');
    setFacSpec('');
    setFacPhoto('');

    try {
      if (isEditing && targetFaculty) {
        await updateFaculty(targetFaculty.id, payload);
        showNotification(`Updated faculty member: ${name}`);
      } else {
        await addFaculty(payload);
        showNotification(`Added faculty member: ${name}`);
      }
    } catch (err) {
      console.error('Failed to save faculty:', err);
      showNotification('Failed to save faculty.');
    }
  };

  const handleFacultyPhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !e.target.files[0]) return;
    try {
      showNotification('Uploading faculty photograph...');
      const res = await uploadFileToStorage(e.target.files[0], 'faculty', `faculty_${Date.now()}`);
      setFacPhoto(res.url);
      showNotification('Faculty photograph uploaded to storage.');
    } catch (err) {
      console.error('Faculty photo error:', err);
      showNotification('Failed to upload faculty photo.');
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-8">
      {/* Coordinator Section */}
      <div className="p-6 rounded-2xl bg-slate-900/60 border border-white/[0.08] shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
              <UserCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-blue-400 uppercase tracking-widest block">
                Executive Leadership
              </span>
              <h3 className="text-xl font-black text-white">
                MDRC Coordinator Information
              </h3>
            </div>
          </div>

          <button
            onClick={() => setIsEditingCoord(!isEditingCoord)}
            className="px-3.5 py-1.5 rounded-xl bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/30 text-blue-300 text-xs font-semibold flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
          >
            <Edit2 className="w-3.5 h-3.5" />
            <span>{isEditingCoord ? 'Close Form' : 'Edit Coordinator Details'}</span>
          </button>
        </div>

        {isEditingCoord ? (
          <form onSubmit={handleSaveCoordinator} className="pt-4 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Coordinator Name *</label>
                <input
                  type="text"
                  required
                  value={coordName}
                  onChange={e => setCoordName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Academic Designation *</label>
                <input
                  type="text"
                  required
                  value={coordDesig}
                  onChange={e => setCoordDesig(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Parent Department *</label>
                <input
                  type="text"
                  required
                  value={coordDept}
                  onChange={e => setCoordDept(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Official Email *</label>
                <input
                  type="email"
                  required
                  value={coordEmail}
                  onChange={e => setCoordEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Contact / Intercom</label>
                <input
                  type="text"
                  value={coordContact}
                  onChange={e => setCoordContact(e.target.value)}
                  placeholder="+91 (369) 2268271"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Coordinator Photo (URL or upload)</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={coordPhoto}
                    onChange={e => setCoordPhoto(e.target.value)}
                    placeholder="https://... or upload"
                    className="flex-1 px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                  <label className="px-3 py-2 rounded-xl bg-emerald-600/20 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center gap-1 cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload</span>
                    <input type="file" accept="image/*" onChange={handleCoordPhotoUpload} className="hidden" />
                  </label>
                </div>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Leadership Brief / Message</label>
              <textarea
                rows={3}
                value={coordIntro}
                onChange={e => setCoordIntro(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsEditingCoord(false)}
                className="px-4 py-1.5 rounded-xl bg-white/5 text-xs text-slate-300 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white shadow-lg shadow-blue-600/30 flex items-center gap-1.5"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Save Coordinator Information</span>
              </button>
            </div>
          </form>
        ) : (
          <div className="pt-4 flex flex-col sm:flex-row items-center gap-5">
            <div className="relative w-24 h-24 rounded-2xl bg-black/40 border border-white/10 overflow-hidden flex-shrink-0 flex items-center justify-center">
              {coordinator.photoUrl ? (
                <img src={coordinator.photoUrl} alt={coordinator.name} className="w-full h-full object-cover" />
              ) : (
                <UserCheck className="w-10 h-10 text-blue-400 opacity-60" />
              )}
            </div>

            <div className="space-y-1.5 text-center sm:text-left flex-1 min-w-0">
              <h4 className="text-base font-bold text-white">{coordinator.name}</h4>
              <p className="text-xs text-blue-400 font-semibold">{coordinator.designation} • {coordinator.department}</p>
              <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">{coordinator.shortIntro}</p>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-[11px] text-slate-400 pt-1">
                <span className="flex items-center gap-1"><Mail className="w-3 h-3 text-slate-500" />{coordinator.email}</span>
                {coordinator.contact && <span className="flex items-center gap-1"><Phone className="w-3 h-3 text-slate-500" />{coordinator.contact}</span>}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Faculty Directory Section */}
      <div className="p-6 rounded-2xl bg-slate-900/60 border border-white/[0.08] shadow-xl space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">
                Academic Staff Directory
              </span>
              <span className="px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 text-[10px] font-bold">
                {facultyList.length} Faculty Members
              </span>
            </div>
            <h3 className="text-xl font-black text-white">
              Faculty Directory Management
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Add new professors, update research specializations, and upload portraits.
            </p>
          </div>

          <button
            onClick={() => {
              setFacName('');
              setFacDesig('Assistant Professor');
              setFacEmail('');
              setFacContact('');
              setFacSpec('');
              setFacPhoto('');
              setIsAddFacultyOpen(true);
            }}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-lg shadow-blue-600/30 flex items-center gap-2 cursor-pointer self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Add Faculty Member</span>
          </button>
        </div>

        {/* Faculty Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {facultyList.map(faculty => (
            <div
              key={faculty.id}
              className="p-4 rounded-xl bg-slate-900/80 border border-white/[0.08] hover:border-white/[0.14] transition-all flex items-start justify-between gap-3 shadow-md"
            >
              <div className="flex items-start gap-3 min-w-0">
                <div className="w-14 h-14 rounded-xl bg-black/40 border border-white/10 overflow-hidden flex-shrink-0 flex items-center justify-center">
                  {faculty.photoUrl ? (
                    <img src={faculty.photoUrl} alt={faculty.name} className="w-full h-full object-cover" />
                  ) : (
                    <Users className="w-6 h-6 text-slate-500" />
                  )}
                </div>

                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs sm:text-sm font-bold text-white truncate max-w-xs">{faculty.name}</h4>
                    {faculty.category && (
                      <span className="px-1.5 py-0.5 rounded bg-white/5 text-[9px] text-slate-300 font-medium">
                        {faculty.category}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-blue-400 font-medium">{faculty.designation}</p>
                  <p className="text-[11px] text-slate-400">{faculty.department}</p>
                  <p className="text-[10px] text-slate-500 truncate" title={faculty.specialisation}>
                    Research: {faculty.specialisation}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 flex-shrink-0">
                <button
                  onClick={() => handleOpenEditFaculty(faculty)}
                  className="p-1.5 rounded-lg bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 transition-colors"
                  title="Edit Faculty"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setItemToDelete(faculty)}
                  className="p-1.5 rounded-lg bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 transition-colors"
                  title="Delete Faculty"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CREATE / EDIT FACULTY MODAL */}
      {(isAddFacultyOpen || editingFaculty) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl bg-slate-900 border border-blue-500/40 p-6 shadow-2xl space-y-4 text-slate-100">
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Users className="w-4 h-4 text-blue-400" />
                {editingFaculty ? `Edit: ${editingFaculty.name}` : 'Add New Faculty Member'}
              </h3>
              <button
                onClick={() => {
                  setIsAddFacultyOpen(false);
                  setEditingFaculty(null);
                }}
                className="p-1 rounded text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveFaculty} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={facName}
                    onChange={e => setFacName(e.target.value)}
                    placeholder="Prof. / Dr. Jane Doe"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Designation *</label>
                  <input
                    type="text"
                    required
                    value={facDesig}
                    onChange={e => setFacDesig(e.target.value)}
                    placeholder="Associate Professor"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Department *</label>
                  <select
                    value={facDept}
                    onChange={e => setFacDept(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                  >
                    {departments.map(d => (
                      <option key={d.id} value={d.name} className="bg-slate-900 text-white">{d.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Category</label>
                  <select
                    value={facCategory}
                    onChange={e => setFacCategory(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                  >
                    <option value="Core Science" className="bg-slate-900 text-white">Core Science</option>
                    <option value="FYUGP" className="bg-slate-900 text-white">FYUGP Faculty</option>
                    <option value="Center Incharge" className="bg-slate-900 text-white">Center Incharge</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Official Email *</label>
                  <input
                    type="email"
                    required
                    value={facEmail}
                    onChange={e => setFacEmail(e.target.value)}
                    placeholder="faculty@nagalanduniversity.ac.in"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Contact Phone</label>
                  <input
                    type="text"
                    value={facContact}
                    onChange={e => setFacContact(e.target.value)}
                    placeholder="+91..."
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Research Specialisation *</label>
                <input
                  type="text"
                  required
                  value={facSpec}
                  onChange={e => setFacSpec(e.target.value)}
                  placeholder="e.g. Molecular Genetics, High Energy Physics, Environmental Toxicology"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Faculty Photograph</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={facPhoto}
                    onChange={e => setFacPhoto(e.target.value)}
                    placeholder="https://... or upload photo"
                    className="flex-1 px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                  <label className="px-3 py-2 rounded-xl bg-emerald-600/20 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center gap-1 cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload</span>
                    <input type="file" accept="image/*" onChange={handleFacultyPhotoUpload} className="hidden" />
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setIsAddFacultyOpen(false);
                    setEditingFaculty(null);
                  }}
                  className="px-4 py-2 rounded-xl bg-white/5 text-xs text-slate-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white shadow-lg shadow-blue-600/30"
                >
                  {editingFaculty ? 'Save Changes' : 'Add to Directory'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE FACULTY MODAL */}
      {itemToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-md rounded-2xl bg-slate-900 border border-rose-500/40 p-6 shadow-2xl space-y-4 text-slate-100">
            <div className="flex items-center gap-3 text-rose-400">
              <AlertCircle className="w-6 h-6" />
              <h3 className="text-base font-bold text-white">Remove Faculty Member</h3>
            </div>
            <p className="text-xs text-slate-300">
              Are you sure you want to remove <strong className="text-white">"{itemToDelete.name}"</strong> ({itemToDelete.designation}) from the MDRC faculty directory?
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setItemToDelete(null)}
                className="px-4 py-1.5 rounded-xl bg-white/5 text-xs text-slate-300 hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={async () => {
                  const target = itemToDelete;
                  setItemToDelete(null);
                  if (!target) return;
                  try {
                    await deleteFaculty(target.id);
                    showNotification(`Removed ${target.name}`);
                  } catch (err) {
                    console.error('Failed to delete faculty:', err);
                    showNotification('Failed to remove faculty.');
                  }
                }}
                className="px-4 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-xs font-bold text-white"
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
