import React, { useState, useMemo } from 'react';
import { useData } from '../../context/DataContext';
import { NewsItem, NewsAttachment } from '../../types';
import { uploadFileToStorage } from '../../lib/storageHelper';
import {
  Plus,
  Trash2,
  Edit2,
  FileText,
  Check,
  X,
  Search,
  Filter,
  Pin,
  Star,
  Upload,
  Download,
  ExternalLink,
  Calendar,
  Eye,
  EyeOff,
  Paperclip,
  ChevronLeft,
  ChevronRight,
  AlertCircle
} from 'lucide-react';

interface NewsNoticeManagerProps {
  showNotification: (msg: string) => void;
}

export const NewsNoticeManager: React.FC<NewsNoticeManagerProps> = ({ showNotification }) => {
  const { newsItems, addNewsItem, updateNewsItem, deleteNewsItem } = useData();

  // Filters and search
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState<'All' | 'published' | 'draft'>('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Add / Edit Modal states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<NewsItem | null>(null);
  const [viewingItem, setViewingItem] = useState<NewsItem | null>(null);
  const [itemToDelete, setItemToDelete] = useState<NewsItem | null>(null);

  // Form State
  const [formTitle, setFormTitle] = useState('');
  const [formDate, setFormDate] = useState('');
  const [formCategory, setFormCategory] = useState('Academic');
  const [formShortDesc, setFormShortDesc] = useState('');
  const [formFullContent, setFormFullContent] = useState('');
  const [formExternalLink, setFormExternalLink] = useState('');
  const [formIsPinned, setFormIsPinned] = useState(false);
  const [formIsFeatured, setFormIsFeatured] = useState(false);
  const [formStatus, setFormStatus] = useState<'published' | 'draft'>('published');
  const [formAttachments, setFormAttachments] = useState<NewsAttachment[]>([]);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const categories = [
    'All',
    'Academic',
    'Notice',
    'Event',
    'Circular',
    'Tender',
    'Exam',
    'Admission',
    'Research'
  ];

  const resetForm = () => {
    setFormTitle('');
    setFormDate(new Date().toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' }));
    setFormCategory('Academic');
    setFormShortDesc('');
    setFormFullContent('');
    setFormExternalLink('');
    setFormIsPinned(false);
    setFormIsFeatured(false);
    setFormStatus('published');
    setFormAttachments([]);
    setUploadError(null);
  };

  const handleOpenAddModal = () => {
    resetForm();
    setIsAddModalOpen(true);
  };

  const handleOpenEditModal = (item: NewsItem) => {
    setEditingItem(item);
    setFormTitle(item.title);
    setFormDate(item.date);
    setFormCategory(item.category || 'Academic');
    setFormShortDesc(item.shortDescription);
    setFormFullContent(item.fullContent || item.shortDescription);
    setFormExternalLink(item.externalLink || '');
    setFormIsPinned(!!item.isPinned);
    setFormIsFeatured(!!item.isFeatured);
    setFormStatus(item.status || 'published');
    
    // Normalize attachments
    let existingAtts: NewsAttachment[] = [];
    if (item.attachments && item.attachments.length > 0) {
      existingAtts = [...item.attachments];
    } else if (item.attachmentName) {
      existingAtts = [{
        id: `att-legacy-${item.id}`,
        name: item.attachmentName,
        type: 'application/pdf',
        size: '1.2 MB'
      }];
    }
    setFormAttachments(existingAtts);
    setUploadError(null);
  };

  // Handle multiple file upload with validation
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError(null);
    if (!e.target.files || e.target.files.length === 0) return;

    const files = Array.from(e.target.files) as File[];
    const MAX_SIZE = 10 * 1024 * 1024; // 10MB limit

    for (const file of files) {
      if (file.size > MAX_SIZE) {
        setUploadError(`File "${file.name}" exceeds the 10MB maximum limit.`);
        continue;
      }

      try {
        showNotification(`Uploading document: ${file.name}...`);
        const res = await uploadFileToStorage(file, 'notices', file.name);
        const newAtt: NewsAttachment = {
          id: `att-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
          name: res.fileName,
          url: res.url,
          type: file.type || 'application/octet-stream',
          size: res.fileSize
        };
        setFormAttachments(prev => [...prev, newAtt]);
        showNotification(`Attached: ${file.name}`);
      } catch (err) {
        console.error('Notice file upload error:', err);
        setUploadError(`Failed to upload ${file.name}.`);
      }
    }

    // Reset input
    e.target.value = '';
  };

  const handleRemoveAttachment = (attId: string) => {
    setFormAttachments(prev => prev.filter(a => a.id !== attId));
  };

  const handleSaveNews = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formShortDesc.trim()) {
      alert('Please provide a title and short description.');
      return;
    }

    const payload = {
      title: formTitle.trim(),
      date: formDate.trim() || new Date().toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' }),
      category: formCategory,
      shortDescription: formShortDesc.trim(),
      fullContent: formFullContent.trim() || formShortDesc.trim(),
      externalLink: formExternalLink.trim() || '',
      isPinned: !!formIsPinned,
      isFeatured: !!formIsFeatured,
      status: formStatus,
      attachments: formAttachments,
      attachmentName: formAttachments.length > 0 ? formAttachments[0].name : ''
    };

    const targetItem = editingItem;
    const isEditing = !!targetItem;
    const title = formTitle.trim();

    // Close modal and reset form immediately for instantaneous UI response
    setEditingItem(null);
    setIsAddModalOpen(false);
    resetForm();

    try {
      if (isEditing && targetItem) {
        await updateNewsItem(targetItem.id, payload);
        showNotification(`Updated notice: "${title}"`);
      } else {
        await addNewsItem(payload);
        showNotification(`Published new notice: "${title}"`);
      }
    } catch (err) {
      console.error('Failed to save news notice:', err);
      showNotification('Error saving notice to Firebase.');
    }
  };

  // Toggle publish/unpublish in list
  const handleTogglePublish = async (item: NewsItem) => {
    const nextStatus = item.status === 'draft' ? 'published' : 'draft';
    try {
      await updateNewsItem(item.id, { status: nextStatus });
      showNotification(`Notice marked as ${nextStatus.toUpperCase()}`);
    } catch (err) {
      console.error('Failed to toggle status:', err);
      showNotification('Failed to update status.');
    }
  };

  // Toggle pin
  const handleTogglePin = async (item: NewsItem) => {
    try {
      await updateNewsItem(item.id, { isPinned: !item.isPinned });
      showNotification(item.isPinned ? 'Notice unpinned' : 'Notice pinned to top');
    } catch (err) {
      console.error('Failed to toggle pin:', err);
      showNotification('Failed to update pin state.');
    }
  };

  // Delete confirmation
  const confirmDelete = async () => {
    if (itemToDelete) {
      const idToDelete = itemToDelete.id;
      setItemToDelete(null);
      try {
        await deleteNewsItem(idToDelete);
        showNotification(`Notice deleted successfully`);
      } catch (err) {
        console.error('Failed to delete notice:', err);
        showNotification('Failed to delete notice.');
      }
    }
  };

  // Filtered and searched news
  const filteredNews = useMemo(() => {
    return newsItems.filter(item => {
      const matchesSearch = 
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.category && item.category.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesCat = categoryFilter === 'All' || item.category === categoryFilter;
      const itemStatus = item.status || 'published';
      const matchesStatus = statusFilter === 'All' || itemStatus === statusFilter;

      return matchesSearch && matchesCat && matchesStatus;
    });
  }, [newsItems, searchQuery, categoryFilter, statusFilter]);

  // Pagination
  const totalPages = Math.ceil(filteredNews.length / itemsPerPage) || 1;
  const paginatedNews = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredNews.slice(start, start + itemsPerPage);
  }, [filteredNews, currentPage]);

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="p-6 rounded-2xl bg-slate-900/60 border border-white/[0.08] shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">
                Official Notices & Circulars
              </span>
              <span className="px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 text-[10px] font-bold">
                {newsItems.length} Total
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              News & Notices Manager
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Publish announcements, pin critical circulars, and upload multiple PDF / DOCX attachments.
            </p>
          </div>

          <button
            onClick={handleOpenAddModal}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 cursor-pointer self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Create New Notice</span>
          </button>
        </div>

        {/* Search, Filter Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by title, keywords..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-black/30 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <select
              value={categoryFilter}
              onChange={(e) => {
                setCategoryFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full px-3 py-2 rounded-xl bg-black/30 border border-white/10 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
            >
              {categories.map(c => (
                <option key={c} value={c} className="bg-slate-900 text-white">Category: {c}</option>
              ))}
            </select>
          </div>

          <div>
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value as any);
                setCurrentPage(1);
              }}
              className="w-full px-3 py-2 rounded-xl bg-black/30 border border-white/10 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
            >
              <option value="All" className="bg-slate-900 text-white">Status: All Statuses</option>
              <option value="published" className="bg-slate-900 text-white">Status: Published Only</option>
              <option value="draft" className="bg-slate-900 text-white">Status: Drafts Only</option>
            </select>
          </div>
        </div>
      </div>

      {/* News Items Table / List */}
      <div className="rounded-2xl bg-slate-900/60 border border-white/[0.08] overflow-hidden shadow-xl">
        <div className="p-4 bg-white/[0.02] border-b border-white/[0.06] flex items-center justify-between">
          <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
            Notices List ({filteredNews.length} displayed)
          </span>
          <span className="text-[11px] text-slate-400">
            Page {currentPage} of {totalPages}
          </span>
        </div>

        {paginatedNews.length === 0 ? (
          <div className="p-12 text-center text-slate-400">
            <FileText className="w-8 h-8 mx-auto mb-2 text-slate-500" />
            <p className="text-sm font-semibold text-slate-300">No notices found</p>
            <p className="text-xs text-slate-500 mt-1">Try adjusting your search criteria or create a new announcement.</p>
          </div>
        ) : (
          <div className="divide-y divide-white/[0.06]">
            {paginatedNews.map((item, index) => {
              const serial = item.serialNumber || (index + 1 < 10 ? `0${index + 1}` : `${index + 1}`);
              const isDraft = item.status === 'draft';
              const attCount = item.attachments?.length || (item.attachmentName ? 1 : 0);

              return (
                <div 
                  key={item.id}
                  className="p-4 sm:p-5 hover:bg-white/[0.02] transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <span className="font-mono text-sm font-bold text-blue-400 pt-0.5">
                      {serial}
                    </span>

                    <div className="space-y-1 min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-sm font-bold text-white tracking-tight truncate max-w-xl">
                          {item.title}
                        </h4>

                        {item.category && (
                          <span className="px-2 py-0.5 rounded-md bg-white/[0.06] text-slate-300 text-[10px] font-semibold">
                            {item.category}
                          </span>
                        )}

                        {item.isPinned && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-500/20 text-blue-300 text-[10px] font-bold">
                            <Pin className="w-2.5 h-2.5 rotate-45" />
                            Pinned
                          </span>
                        )}

                        {isDraft ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 text-[10px] font-bold">
                            <EyeOff className="w-2.5 h-2.5" />
                            Draft
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                            <Eye className="w-2.5 h-2.5" />
                            Published
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-slate-400 line-clamp-1">
                        {item.shortDescription}
                      </p>

                      <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500 pt-1">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-slate-400" />
                          {item.date}
                        </span>

                        {attCount > 0 && (
                          <span className="flex items-center gap-1 text-emerald-400 font-medium">
                            <Paperclip className="w-3 h-3" />
                            {attCount} {attCount === 1 ? 'Attachment' : 'Attachments'}
                          </span>
                        )}

                        {item.externalLink && (
                          <span className="flex items-center gap-1 text-blue-400">
                            <ExternalLink className="w-3 h-3" />
                            Link attached
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 self-end md:self-auto flex-shrink-0">
                    <button
                      onClick={() => handleTogglePin(item)}
                      className={`p-2 rounded-xl border text-xs transition-colors cursor-pointer ${
                        item.isPinned
                          ? 'bg-blue-500/20 border-blue-500/40 text-blue-300'
                          : 'bg-white/[0.04] border-white/[0.08] text-slate-400 hover:text-white'
                      }`}
                      title={item.isPinned ? 'Unpin from top' : 'Pin to top'}
                    >
                      <Pin className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => handleTogglePublish(item)}
                      className={`px-2.5 py-1.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                        isDraft
                          ? 'bg-emerald-600/20 border-emerald-500/40 text-emerald-300 hover:bg-emerald-600/30'
                          : 'bg-amber-600/20 border-amber-500/40 text-amber-300 hover:bg-amber-600/30'
                      }`}
                      title={isDraft ? 'Click to Publish' : 'Click to Unpublish'}
                    >
                      {isDraft ? 'Publish' : 'Unpublish'}
                    </button>

                    <button
                      onClick={() => setViewingItem(item)}
                      className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-slate-300 hover:text-white transition-colors cursor-pointer"
                      title="Preview Notice"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => handleOpenEditModal(item)}
                      className="p-2 rounded-xl bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/30 text-blue-300 hover:text-white transition-colors cursor-pointer"
                      title="Edit Notice"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => setItemToDelete(item)}
                      className="p-2 rounded-xl bg-rose-600/20 hover:bg-rose-600/30 border border-rose-500/30 text-rose-300 hover:text-white transition-colors cursor-pointer"
                      title="Delete Notice"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Pagination bar */}
        {totalPages > 1 && (
          <div className="p-4 bg-white/[0.02] border-t border-white/[0.06] flex items-center justify-between">
            <button
              onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] disabled:opacity-30 text-xs text-slate-300 flex items-center gap-1"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Previous</span>
            </button>

            <span className="text-xs text-slate-400">
              Page {currentPage} of {totalPages}
            </span>

            <button
              onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] disabled:opacity-30 text-xs text-slate-300 flex items-center gap-1"
            >
              <span>Next</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* CREATE / EDIT NOTICE MODAL */}
      {(isAddModalOpen || editingItem) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
          <div className="w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-2xl bg-slate-900 border border-blue-500/40 p-6 shadow-2xl space-y-5 text-slate-100">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div>
                <span className="text-[11px] font-bold text-blue-400 uppercase tracking-widest">
                  {editingItem ? 'Edit Notice' : 'New Circular'}
                </span>
                <h3 className="text-lg font-bold text-white">
                  {editingItem ? `Editing: ${editingItem.title}` : 'Create News & Notice Announcement'}
                </h3>
              </div>
              <button
                onClick={() => {
                  setIsAddModalOpen(false);
                  setEditingItem(null);
                }}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveNews} className="space-y-4">
              {/* Title */}
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Notice Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Schedule of FYUGP Odd Semester Examinations 2026"
                  value={formTitle}
                  onChange={e => setFormTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* Date and Category */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">
                    Announcement Date *
                  </label>
                  <input
                    type="text"
                    required
                    value={formDate}
                    onChange={e => setFormDate(e.target.value)}
                    placeholder="September 15, 2026"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">
                    Category *
                  </label>
                  <select
                    value={formCategory}
                    onChange={e => setFormCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                  >
                    {categories.filter(c => c !== 'All').map(c => (
                      <option key={c} value={c} className="bg-slate-900 text-white">{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Short Description */}
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Short Summary (Appears on card preview) *
                </label>
                <textarea
                  required
                  rows={2}
                  value={formShortDesc}
                  onChange={e => setFormShortDesc(e.target.value)}
                  placeholder="Brief 1-2 sentence overview of the notice..."
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* Full Content */}
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Full Detailed Text (Modal / Expanded View)
                </label>
                <textarea
                  rows={4}
                  value={formFullContent}
                  onChange={e => setFormFullContent(e.target.value)}
                  placeholder="Comprehensive announcement details, instructions, eligibility, contact desk..."
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* External Link */}
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  External Reference Link (Optional)
                </label>
                <input
                  type="url"
                  placeholder="https://nagalanduniversity.ac.in/circulars/..."
                  value={formExternalLink}
                  onChange={e => setFormExternalLink(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* Multiple Attachments Section */}
              <div className="p-4 rounded-xl bg-black/30 border border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Paperclip className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs font-bold text-white">
                      Attachments & Circular Documents
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-400">
                    PDF, DOCX, XLSX, Images (Max 10MB each)
                  </span>
                </div>

                {uploadError && (
                  <div className="p-2 rounded-lg bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2">
                    <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                    <span>{uploadError}</span>
                  </div>
                )}

                {/* Upload Button */}
                <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/30 text-emerald-300 text-xs font-semibold cursor-pointer transition-colors">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Choose Files to Attach</span>
                  <input
                    type="file"
                    multiple
                    accept=".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>

                {/* Attached Files List */}
                {formAttachments.length > 0 && (
                  <div className="space-y-2 pt-2">
                    {formAttachments.map((att) => (
                      <div
                        key={att.id}
                        className="flex items-center justify-between p-2.5 rounded-lg bg-white/[0.04] border border-white/[0.08]"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <FileText className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
                          <span className="text-xs text-slate-200 truncate">{att.name}</span>
                          {att.size && (
                            <span className="text-[10px] text-slate-500 font-mono">({att.size})</span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveAttachment(att.id)}
                          className="p-1 rounded text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                          title="Remove Attachment"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Toggles: Status, Pin, Featured */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <label className="flex items-center gap-2.5 p-3 rounded-xl bg-black/20 border border-white/10 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formStatus === 'published'}
                    onChange={e => setFormStatus(e.target.checked ? 'published' : 'draft')}
                    className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-white/20 bg-black/40"
                  />
                  <div>
                    <span className="text-xs font-semibold text-white block">Published</span>
                    <span className="text-[10px] text-slate-400">Visible on public site</span>
                  </div>
                </label>

                <label className="flex items-center gap-2.5 p-3 rounded-xl bg-black/20 border border-white/10 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formIsPinned}
                    onChange={e => setFormIsPinned(e.target.checked)}
                    className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-white/20 bg-black/40"
                  />
                  <div>
                    <span className="text-xs font-semibold text-white block">Pin to Top</span>
                    <span className="text-[10px] text-slate-400">Prioritized in notices</span>
                  </div>
                </label>

                <label className="flex items-center gap-2.5 p-3 rounded-xl bg-black/20 border border-white/10 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formIsFeatured}
                    onChange={e => setFormIsFeatured(e.target.checked)}
                    className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-white/20 bg-black/40"
                  />
                  <div>
                    <span className="text-xs font-semibold text-white block">Featured</span>
                    <span className="text-[10px] text-slate-400">Highlighted badge</span>
                  </div>
                </label>
              </div>

              {/* Submit Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setIsAddModalOpen(false);
                    setEditingItem(null);
                  }}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-300 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white transition-all shadow-lg shadow-blue-600/30 flex items-center gap-2"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>{editingItem ? 'Save Updates' : 'Publish Notice'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* VIEW NOTICE MODAL */}
      {viewingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-xl rounded-2xl bg-slate-900 border border-white/20 p-6 shadow-2xl space-y-4 text-slate-100">
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-white/10">
              <div>
                <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest block">
                  {viewingItem.category || 'Official Notice'} • {viewingItem.date}
                </span>
                <h3 className="text-base font-bold text-white mt-1">
                  {viewingItem.title}
                </h3>
              </div>
              <button
                onClick={() => setViewingItem(null)}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-line">
              {viewingItem.fullContent || viewingItem.shortDescription}
            </p>

            {/* Attachments */}
            {((viewingItem.attachments && viewingItem.attachments.length > 0) || viewingItem.attachmentName) && (
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08] space-y-2">
                <span className="text-[11px] font-bold text-slate-300 block">
                  Available Attachments:
                </span>
                <div className="space-y-1.5">
                  {viewingItem.attachments?.map((att) => (
                    <div key={att.id} className="flex items-center justify-between text-xs text-emerald-400 bg-emerald-950/30 px-3 py-2 rounded-lg border border-emerald-500/20">
                      <span className="truncate flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5" />
                        {att.name}
                      </span>
                      {att.url && (
                        <a
                          href={att.url}
                          download={att.name}
                          className="text-[11px] text-emerald-300 hover:underline flex items-center gap-1 font-semibold"
                        >
                          <Download className="w-3 h-3" />
                          Download
                        </a>
                      )}
                    </div>
                  ))}
                  {!viewingItem.attachments?.length && viewingItem.attachmentName && (
                    <div className="flex items-center justify-between text-xs text-emerald-400 bg-emerald-950/30 px-3 py-2 rounded-lg border border-emerald-500/20">
                      <span className="truncate flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5" />
                        {viewingItem.attachmentName}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setViewingItem(null)}
                className="px-4 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {itemToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-md rounded-2xl bg-slate-900 border border-rose-500/40 p-6 shadow-2xl space-y-4 text-slate-100">
            <div className="flex items-center gap-3 text-rose-400">
              <AlertCircle className="w-6 h-6" />
              <h3 className="text-base font-bold text-white">Confirm Notice Deletion</h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Are you sure you want to permanently delete <strong className="text-white">"{itemToDelete.title}"</strong>? This will remove the notice and any attached documents from the public website.
            </p>
            <div className="flex items-center justify-end gap-3 pt-3">
              <button
                onClick={() => setItemToDelete(null)}
                className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-300"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-xs font-bold text-white shadow-lg shadow-rose-600/30"
              >
                Delete Notice
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
