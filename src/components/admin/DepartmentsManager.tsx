import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Department } from '../../types';
import {
  Building2,
  Plus,
  Trash2,
  Edit2,
  Layers,
  Check,
  X,
  AlertCircle
} from 'lucide-react';

interface DepartmentsManagerProps {
  showNotification: (msg: string) => void;
}

export const DepartmentsManager: React.FC<DepartmentsManagerProps> = ({ showNotification }) => {
  const { departments, addDepartment, updateDepartment, deleteDepartment } = useData();

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingDept, setEditingDept] = useState<Department | null>(null);
  const [itemToDelete, setItemToDelete] = useState<Department | null>(null);

  // Form states
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [overview, setOverview] = useState('');
  const [disciplinesStr, setDisciplinesStr] = useState('');

  const resetForm = () => {
    setCode('');
    setName('');
    setOverview('');
    setDisciplinesStr('');
  };

  const handleOpenEdit = (dept: Department) => {
    setEditingDept(dept);
    setCode(dept.code);
    setName(dept.name);
    setOverview(dept.overview);
    setDisciplinesStr(dept.disciplines.join(', '));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim() || !name.trim()) return;

    const disciplines = disciplinesStr.split(',').map(d => d.trim()).filter(Boolean);
    const targetDept = editingDept;
    const isEditing = !!targetDept;
    const deptName = name.trim();
    const payload = {
      code: code.trim(),
      name: name.trim(),
      overview: overview.trim(),
      disciplines
    };

    // Reset and dismiss immediately
    setEditingDept(null);
    setIsAddOpen(false);
    resetForm();

    try {
      if (isEditing && targetDept) {
        await updateDepartment(targetDept.id, payload);
        showNotification(`Updated department: ${deptName}`);
      } else {
        await addDepartment(payload);
        showNotification(`Added new department: ${deptName}`);
      }
    } catch (err) {
      console.error('Failed to save department:', err);
      showNotification('Failed to save department.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 rounded-2xl bg-slate-900/60 border border-white/[0.08] shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">
                Academic Units & Disciplines
              </span>
              <span className="px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 text-[10px] font-bold">
                {departments.length} Departments Total
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Departments & Divisions Manager
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Manage participating departments across Nagaland University contributing to MDRC programs.
            </p>
          </div>

          <button
            onClick={() => {
              resetForm();
              setIsAddOpen(true);
            }}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-lg shadow-blue-600/30 flex items-center gap-2 cursor-pointer self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Add Department</span>
          </button>
        </div>
      </div>

      {/* Department Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {departments.map((dept) => (
          <div
            key={dept.id}
            className="p-5 rounded-2xl bg-slate-900/70 border border-white/[0.08] hover:border-white/[0.14] transition-all shadow-xl space-y-3"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-blue-600/20 border border-blue-500/30 text-blue-400 flex items-center justify-center font-mono text-xs font-bold">
                  {dept.code}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white tracking-tight">
                    {dept.name}
                  </h4>
                  <span className="text-[11px] text-slate-400">
                    Code: {dept.code}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => handleOpenEdit(dept)}
                  className="p-1.5 rounded-lg bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 transition-colors"
                  title="Edit Department"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setItemToDelete(dept)}
                  className="p-1.5 rounded-lg bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 transition-colors"
                  title="Delete Department"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              {dept.overview}
            </p>

            {dept.disciplines && dept.disciplines.length > 0 && (
              <div className="pt-2 border-t border-white/[0.06]">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                  Core Disciplines
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {dept.disciplines.map((disc, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded-md bg-white/[0.04] text-[11px] text-slate-300 border border-white/[0.06]"
                    >
                      {disc}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* CREATE / EDIT MODAL */}
      {(isAddOpen || editingDept) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-lg rounded-2xl bg-slate-900 border border-blue-500/40 p-6 shadow-2xl space-y-4 text-slate-100">
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Building2 className="w-4 h-4 text-blue-400" />
                {editingDept ? `Edit: ${editingDept.name}` : 'Add New Department'}
              </h3>
              <button
                onClick={() => {
                  setIsAddOpen(false);
                  setEditingDept(null);
                }}
                className="p-1 rounded text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">
                    Dept Code *
                  </label>
                  <input
                    type="text"
                    required
                    value={code}
                    onChange={e => setCode(e.target.value)}
                    placeholder="e.g. BOT, CHEM"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white uppercase focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-slate-300 block mb-1">
                    Department Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="e.g. Department of Biotechnology"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Department Overview
                </label>
                <textarea
                  rows={3}
                  value={overview}
                  onChange={e => setOverview(e.target.value)}
                  placeholder="Overview of research facilities, labs, and faculty specializations..."
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Core Disciplines (comma separated)
                </label>
                <input
                  type="text"
                  value={disciplinesStr}
                  onChange={e => setDisciplinesStr(e.target.value)}
                  placeholder="e.g. Plant Pathology, Microbial Ecology, Bio-informatics"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setIsAddOpen(false);
                    setEditingDept(null);
                  }}
                  className="px-4 py-1.5 rounded-xl bg-white/5 text-xs text-slate-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white shadow-lg shadow-blue-600/30"
                >
                  {editingDept ? 'Save Changes' : 'Add Department'}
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
              <h3 className="text-base font-bold text-white">Delete Department</h3>
            </div>
            <p className="text-xs text-slate-300">
              Are you sure you want to delete <strong className="text-white">"{itemToDelete.name}"</strong>?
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
                    await deleteDepartment(target.id);
                    showNotification(`Deleted ${target.name}`);
                  } catch (err) {
                    console.error('Failed to delete department:', err);
                    showNotification('Failed to delete department.');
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
