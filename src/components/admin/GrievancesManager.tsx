import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { GrievanceSubmission } from '../../types';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  User,
  Mail,
  Phone,
  FileText,
  Search,
  Check,
  Eye,
  X,
  Edit3,
  Image as ImageIcon,
  Save,
  Trash2,
  Upload,
  ShieldCheck
} from 'lucide-react';

interface GrievancesManagerProps {
  showNotification: (msg: string) => void;
}

export const GrievancesManager: React.FC<GrievancesManagerProps> = ({ showNotification }) => {
  const { grievances, updateGrievanceStatus, updateGrievance, deleteGrievance } = useData();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'Pending' | 'Under Review' | 'Resolved'>('all');
  const [viewingGrievance, setViewingGrievance] = useState<GrievanceSubmission | null>(null);
  const [editingGrievance, setEditingGrievance] = useState<GrievanceSubmission | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const filtered = grievances.filter(g => {
    const matchesSearch =
      g.referenceId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (g.email && g.email.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesStatus = statusFilter === 'all' || g.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleStatusChange = async (id: string, newStatus: GrievanceSubmission['status']) => {
    try {
      await updateGrievanceStatus(id, newStatus);
      showNotification(`Updated grievance status to "${newStatus}"`);
      if (viewingGrievance && viewingGrievance.id === id) {
        setViewingGrievance(prev => prev ? { ...prev, status: newStatus } : null);
      }
      if (editingGrievance && editingGrievance.id === id) {
        setEditingGrievance(prev => prev ? { ...prev, status: newStatus } : null);
      }
    } catch (err) {
      console.error('Failed to update grievance status:', err);
      showNotification('Failed to update status in Firebase.');
    }
  };

  const handleOpenEdit = (g: GrievanceSubmission) => {
    setEditingGrievance({
      ...g,
      resolutionNotes: g.resolutionNotes || '',
      resolutionImageUrl: g.resolutionImageUrl || '',
      assignedOfficer: g.assignedOfficer || 'Coordinator, MDRC & Redressal Cell'
    });
    setViewingGrievance(null);
  };

  const handleSaveResolution = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingGrievance) return;

    try {
      setIsSaving(true);
      await updateGrievance(editingGrievance.id, {
        status: editingGrievance.status,
        resolutionNotes: editingGrievance.resolutionNotes,
        resolutionImageUrl: editingGrievance.resolutionImageUrl,
        assignedOfficer: editingGrievance.assignedOfficer,
        resolutionAttachmentName: editingGrievance.resolutionAttachmentName
      });

      showNotification(`Resolution saved for ticket #${editingGrievance.referenceId}`);
      setEditingGrievance(null);
    } catch (err) {
      console.error('Failed to save grievance resolution:', err);
      showNotification('Failed to save resolution to Firebase.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string, refId: string) => {
    if (confirm(`Are you sure you want to delete grievance ticket ${refId}? This action is irreversible.`)) {
      try {
        await deleteGrievance(id);
        showNotification(`Deleted ticket #${refId}`);
        if (viewingGrievance?.id === id) setViewingGrievance(null);
        if (editingGrievance?.id === id) setEditingGrievance(null);
      } catch (err) {
        console.error('Failed to delete grievance:', err);
        showNotification('Failed to delete grievance ticket.');
      }
    }
  };

  const handleResolutionImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditingGrievance(prev => prev ? {
          ...prev,
          resolutionImageUrl: reader.result as string,
          resolutionAttachmentName: file.name
        } : null);
      };
      reader.readAsDataURL(file);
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
                Student & Scholar Support
              </span>
              <span className="px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 text-[10px] font-bold">
                {grievances.length} Tickets
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Grievance & Redressal Desk
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Review submitted student and scholar grievances, update status, add resolution notes and photos, or dispatch committee outcomes.
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-6">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by ticket #, student name, email, subject..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-black/30 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value as any)}
              className="w-full px-3 py-2 rounded-xl bg-black/30 border border-white/10 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
            >
              <option value="all" className="bg-slate-900 text-white">All Grievances</option>
              <option value="Pending" className="bg-slate-900 text-white">Pending Review</option>
              <option value="Under Review" className="bg-slate-900 text-white">Under Review</option>
              <option value="Resolved" className="bg-slate-900 text-white">Resolved / Closed</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grievances List */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="p-12 rounded-2xl bg-slate-900/40 border border-white/[0.06] text-center text-slate-400">
            <CheckCircle2 className="w-8 h-8 mx-auto mb-2 text-slate-500" />
            <p className="text-sm font-semibold text-white">No grievances found</p>
            <p className="text-xs text-slate-500 mt-1">All tickets matching this criteria have been resolved or do not exist.</p>
          </div>
        ) : (
          filtered.map(g => {
            const isResolved = g.status === 'Resolved';
            const isUnderReview = g.status === 'Under Review';

            return (
              <div
                key={g.id}
                className="p-4 sm:p-5 rounded-2xl bg-slate-900/70 border border-white/[0.08] hover:border-white/[0.14] transition-all shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                      {g.referenceId}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-white/5 text-slate-300">
                      {g.category}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      isResolved
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        : isUnderReview
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                    }`}>
                      {g.status}
                    </span>
                    {g.resolutionNotes && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-950/60 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                        <Check className="w-3 h-3" />
                        Resolution Logged
                      </span>
                    )}
                  </div>

                  <h4 className="text-sm font-bold text-white tracking-tight">
                    {g.subject}
                  </h4>

                  <p className="text-xs text-slate-400 line-clamp-1">
                    {g.message}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-500 pt-1">
                    <span className="flex items-center gap-1 text-slate-300">
                      <User className="w-3 h-3 text-slate-400" />
                      {g.name}
                    </span>
                    <span className="flex items-center gap-1 text-slate-400">
                      <Mail className="w-3 h-3 text-slate-500" />
                      {g.email}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-500" />
                      {new Date(g.submittedAt).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })}
                    </span>
                    {g.attachmentName && (
                      <span className="text-emerald-400 flex items-center gap-1 font-medium">
                        <FileText className="w-3 h-3" />
                        {g.attachmentName}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end md:self-auto flex-shrink-0">
                  <select
                    value={g.status}
                    onChange={e => handleStatusChange(g.id, e.target.value as any)}
                    className="px-2.5 py-1.5 rounded-xl bg-black/40 border border-white/10 text-xs text-slate-200 focus:outline-none focus:border-blue-500 cursor-pointer"
                  >
                    <option value="Pending" className="bg-slate-900 text-white">Pending</option>
                    <option value="Under Review" className="bg-slate-900 text-white">Under Review</option>
                    <option value="Resolved" className="bg-slate-900 text-white">Resolved</option>
                  </select>

                  <button
                    onClick={() => setViewingGrievance(g)}
                    className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white transition-colors cursor-pointer"
                    title="View Ticket Details"
                  >
                    <Eye className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => handleOpenEdit(g)}
                    className="p-2 rounded-xl bg-blue-600/20 hover:bg-blue-600/40 text-blue-300 hover:text-blue-100 transition-colors cursor-pointer"
                    title="Edit Resolution & Details"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => handleDelete(g.id, g.referenceId)}
                    className="p-2 rounded-xl bg-rose-600/10 hover:bg-rose-600/30 text-rose-400 hover:text-rose-200 transition-colors cursor-pointer"
                    title="Delete Ticket"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* VIEW MODAL */}
      {viewingGrievance && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl bg-slate-900 border border-white/20 p-6 shadow-2xl space-y-4 text-slate-100">
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-white/10">
              <div>
                <span className="font-mono text-xs font-bold text-blue-400 block">
                  Reference #{viewingGrievance.referenceId} • {viewingGrievance.category}
                </span>
                <h3 className="text-base font-bold text-white mt-1">
                  {viewingGrievance.subject}
                </h3>
              </div>
              <button
                onClick={() => setViewingGrievance(null)}
                className="p-1 rounded text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] grid grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Complainant / Representative</span>
                <span className="text-white font-semibold">{viewingGrievance.name}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Email Address</span>
                <span className="text-white font-semibold">{viewingGrievance.email}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Contact Phone</span>
                <span className="text-white font-semibold">{viewingGrievance.contact || 'N/A'}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Submitted Date</span>
                <span className="text-white font-semibold">{new Date(viewingGrievance.submittedAt).toLocaleDateString()}</span>
              </div>
            </div>

            <div>
              <span className="text-xs font-semibold text-slate-300 block mb-1">Message Description:</span>
              <p className="p-3 rounded-xl bg-black/40 border border-white/10 text-xs text-slate-300 leading-relaxed whitespace-pre-line">
                {viewingGrievance.message}
              </p>
            </div>

            {viewingGrievance.attachmentName && (
              <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/30 flex items-center justify-between text-xs text-emerald-300">
                <span className="flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  <span>{viewingGrievance.attachmentName}</span>
                </span>
                <span className="text-slate-400 font-medium">Attachment Verified</span>
              </div>
            )}

            {/* Resolution Display if present */}
            {viewingGrievance.resolutionNotes && (
              <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/30 space-y-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-bold text-emerald-300 uppercase">Resolution Report</span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed whitespace-pre-line bg-black/40 p-3 rounded-lg border border-emerald-500/20">
                  {viewingGrievance.resolutionNotes}
                </p>
                {viewingGrievance.resolutionImageUrl && (
                  <div className="pt-2">
                    <span className="text-[11px] text-slate-400 block mb-1">Verification / Evidence Photo:</span>
                    <img 
                      src={viewingGrievance.resolutionImageUrl} 
                      alt="Resolution" 
                      className="max-h-48 rounded-lg border border-emerald-500/30 object-contain bg-black/50"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}
              </div>
            )}

            <div className="flex items-center justify-between pt-3 border-t border-white/10">
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400">Status:</span>
                <select
                  value={viewingGrievance.status}
                  onChange={e => handleStatusChange(viewingGrievance.id, e.target.value as any)}
                  className="px-2.5 py-1 rounded-lg bg-black/40 border border-white/10 text-xs text-slate-200 cursor-pointer"
                >
                  <option value="Pending">Pending</option>
                  <option value="Under Review">Under Review</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleOpenEdit(viewingGrievance)}
                  className="px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white flex items-center gap-1.5 cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit Resolution</span>
                </button>
                <button
                  onClick={() => setViewingGrievance(null)}
                  className="px-4 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* EDIT / RESOLUTION MODAL */}
      {editingGrievance && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <form
            onSubmit={handleSaveResolution}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-slate-900 border border-blue-500/30 p-6 shadow-2xl space-y-4 text-slate-100"
          >
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-white/10">
              <div>
                <span className="font-mono text-xs font-bold text-blue-400 block">
                  Edit Grievance & Resolution • #{editingGrievance.referenceId}
                </span>
                <h3 className="text-base font-bold text-white mt-0.5">
                  {editingGrievance.subject}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingGrievance(null)}
                className="p-1 rounded text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Status & Officer Assignment */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                  Grievance Status
                </label>
                <select
                  value={editingGrievance.status}
                  onChange={e => setEditingGrievance(prev => prev ? { ...prev, status: e.target.value as any } : null)}
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/15 text-xs text-slate-200 focus:outline-none focus:border-blue-500 cursor-pointer"
                >
                  <option value="Pending">Pending (Awaiting Committee)</option>
                  <option value="Under Review">Under Review (Investigation In Progress)</option>
                  <option value="Resolved">Resolved / Closed (Action Completed)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                  Assigned Officer / Authority
                </label>
                <input
                  type="text"
                  value={editingGrievance.assignedOfficer || ''}
                  onChange={e => setEditingGrievance(prev => prev ? { ...prev, assignedOfficer: e.target.value } : null)}
                  placeholder="e.g., Prof. Incharge, MDRC Redressal Cell"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/15 text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {/* Resolution Text Area */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                Resolution Notes & Official Action Taken
              </label>
              <textarea
                rows={4}
                value={editingGrievance.resolutionNotes || ''}
                onChange={e => setEditingGrievance(prev => prev ? { ...prev, resolutionNotes: e.target.value } : null)}
                placeholder="Detail the steps taken, findings by the committee, repair/maintenance logs, or institutional decisions provided to the applicant..."
                className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/15 text-xs text-white focus:outline-none focus:border-blue-500 resize-y"
              ></textarea>
              <span className="text-[11px] text-slate-400 mt-1 block">
                This resolution statement will be viewable by the applicant when tracking their reference number.
              </span>
            </div>

            {/* Resolution Image URL or File Upload */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                Resolution Image / Evidence URL (or upload photo)
              </label>
              <div className="space-y-2">
                <input
                  type="text"
                  value={editingGrievance.resolutionImageUrl || ''}
                  onChange={e => setEditingGrievance(prev => prev ? { ...prev, resolutionImageUrl: e.target.value } : null)}
                  placeholder="Paste image URL (https://...) or choose file below"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/15 text-xs text-white focus:outline-none focus:border-blue-500"
                />
                
                <div className="flex items-center gap-3">
                  <label 
                    htmlFor="resolution-img-upload"
                    className="cursor-pointer px-3 py-1.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-semibold text-slate-300 flex items-center gap-1.5 transition-colors"
                  >
                    <Upload className="w-3.5 h-3.5 text-blue-400" />
                    <span>Upload Image File</span>
                  </label>
                  <input
                    id="resolution-img-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleResolutionImageUpload}
                    className="hidden"
                  />
                  {editingGrievance.resolutionImageUrl && (
                    <button
                      type="button"
                      onClick={() => setEditingGrievance(prev => prev ? { ...prev, resolutionImageUrl: '' } : null)}
                      className="text-xs text-rose-400 hover:text-rose-300 underline cursor-pointer"
                    >
                      Clear Image
                    </button>
                  )}
                </div>

                {editingGrievance.resolutionImageUrl && (
                  <div className="p-2 rounded-xl bg-black/40 border border-white/10 max-w-xs">
                    <img 
                      src={editingGrievance.resolutionImageUrl} 
                      alt="Preview" 
                      className="max-h-36 rounded-lg object-contain mx-auto"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <button
                type="button"
                onClick={() => handleDelete(editingGrievance.id, editingGrievance.referenceId)}
                className="px-3.5 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-xs font-semibold text-rose-400 flex items-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete Ticket</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditingGrievance(null)}
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-slate-300 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-xs font-semibold text-white flex items-center gap-1.5 shadow-lg shadow-blue-600/20 cursor-pointer disabled:opacity-50"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{isSaving ? 'Saving...' : 'Save Resolution'}</span>
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
