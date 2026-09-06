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
  X
} from 'lucide-react';

interface GrievancesManagerProps {
  showNotification: (msg: string) => void;
}

export const GrievancesManager: React.FC<GrievancesManagerProps> = ({ showNotification }) => {
  const { grievances, updateGrievanceStatus } = useData();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'Pending' | 'Under Review' | 'Resolved'>('all');
  const [viewingGrievance, setViewingGrievance] = useState<GrievanceSubmission | null>(null);

  const filtered = grievances.filter(g => {
    const matchesSearch =
      g.referenceId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.category.toLowerCase().includes(searchQuery.toLowerCase());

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
    } catch (err) {
      console.error('Failed to update grievance status:', err);
      showNotification('Failed to update status in Firebase.');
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
              Review submitted student and scholar grievances, track resolution milestones, and access attached evidence.
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-6">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by ticket #, student name, subject..."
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
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* VIEW MODAL */}
      {viewingGrievance && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-xl rounded-2xl bg-slate-900 border border-white/20 p-6 shadow-2xl space-y-4 text-slate-100">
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

              <button
                onClick={() => setViewingGrievance(null)}
                className="px-4 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
