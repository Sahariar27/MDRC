import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { DownloadDocument, GalleryItem } from '../../types';
import { uploadFileToStorage } from '../../lib/storageHelper';
import {
  Download,
  Image as ImageIcon,
  Plus,
  Trash2,
  Edit2,
  Upload,
  Check,
  X,
  FileText,
  AlertCircle,
  ExternalLink
} from 'lucide-react';

interface DownloadsGalleryManagerProps {
  showNotification: (msg: string) => void;
}

export const DownloadsGalleryManager: React.FC<DownloadsGalleryManagerProps> = ({ showNotification }) => {
  const {
    downloads,
    addDownload,
    updateDownload,
    deleteDownload,
    galleryItems,
    addGalleryItem,
    updateGalleryItem,
    deleteGalleryItem
  } = useData();

  const [activeTab, setActiveTab] = useState<'downloads' | 'gallery'>('downloads');

  // Downloads state
  const [isAddDlOpen, setIsAddDlOpen] = useState(false);
  const [editingDl, setEditingDl] = useState<DownloadDocument | null>(null);
  const [dlTitle, setDlTitle] = useState('');
  const [dlCategory, setDlCategory] = useState<'Forms' | 'Prospectus' | 'Academic' | 'Reports' | 'General'>('Forms');
  const [dlFileName, setDlFileName] = useState('');
  const [dlSize, setDlSize] = useState('1.5 MB');
  const [dlUrl, setDlUrl] = useState('');

  // Gallery state
  const [isAddGalOpen, setIsAddGalOpen] = useState(false);
  const [editingGal, setEditingGal] = useState<GalleryItem | null>(null);
  const [galTitle, setGalTitle] = useState('');
  const [galCategory, setGalCategory] = useState('Laboratories');
  const [galCaption, setGalCaption] = useState('');
  const [galUrl, setGalUrl] = useState('');
  const [galDate, setGalDate] = useState(new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }));

  // Delete
  const [itemToDelete, setItemToDelete] = useState<{ type: 'download' | 'gallery'; id: string; name: string } | null>(null);

  // Handle Download Save
  const handleSaveDownload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!dlTitle.trim() || !dlFileName.trim()) return;

    const payload = {
      title: dlTitle.trim(),
      category: dlCategory,
      fileName: dlFileName.trim(),
      fileSize: dlSize.trim() || '1.0 MB',
      fileUrl: dlUrl.trim(),
      date: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
    };

    const targetDl = editingDl;
    const isEditing = !!targetDl;
    const title = dlTitle.trim();

    // Reset and dismiss immediately
    setEditingDl(null);
    setIsAddDlOpen(false);
    setDlTitle('');
    setDlFileName('');
    setDlUrl('');

    try {
      if (isEditing && targetDl) {
        await updateDownload(targetDl.id, payload);
        showNotification(`Updated download: ${title}`);
      } else {
        await addDownload(payload);
        showNotification(`Added download item: ${title}`);
      }
    } catch (err) {
      console.error('Failed to save download:', err);
      showNotification('Failed to save download document.');
    }
  };

  const handleDlFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !e.target.files[0]) return;
    const file = e.target.files[0];
    setDlFileName(file.name);

    try {
      showNotification(`Uploading document ${file.name}...`);
      const res = await uploadFileToStorage(file, 'downloads', file.name);
      setDlUrl(res.url);
      setDlSize(res.fileSize);
      showNotification(`Uploaded ${file.name} to storage.`);
    } catch (err) {
      console.error('Download file error:', err);
      showNotification(`Failed to upload ${file.name}`);
    } finally {
      e.target.value = '';
    }
  };

  // Handle Gallery Save
  const handleSaveGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!galTitle.trim()) return;

    const payload = {
      title: galTitle.trim(),
      category: galCategory,
      caption: galCaption.trim(),
      type: 'image' as const,
      url: galUrl.trim(),
      date: galDate.trim()
    };

    const targetGal = editingGal;
    const isEditing = !!targetGal;
    const title = galTitle.trim();

    // Reset and dismiss immediately
    setEditingGal(null);
    setIsAddGalOpen(false);
    setGalTitle('');
    setGalCaption('');
    setGalUrl('');

    try {
      if (isEditing && targetGal) {
        await updateGalleryItem(targetGal.id, payload);
        showNotification(`Updated gallery photo: ${title}`);
      } else {
        await addGalleryItem(payload);
        showNotification(`Added photo to gallery: ${title}`);
      }
    } catch (err) {
      console.error('Failed to save gallery item:', err);
      showNotification('Failed to save gallery item.');
    }
  };

  const handleGalFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !e.target.files[0]) return;
    const file = e.target.files[0];
    try {
      showNotification('Uploading photo to storage...');
      const res = await uploadFileToStorage(file, 'gallery', file.name);
      setGalUrl(res.url);
      showNotification('Loaded gallery image to storage.');
    } catch (err) {
      console.error('Gallery file error:', err);
      showNotification('Failed to upload image.');
    } finally {
      e.target.value = '';
    }
  };

  const confirmDelete = async () => {
    if (!itemToDelete) return;
    const target = { ...itemToDelete };
    setItemToDelete(null);

    try {
      if (target.type === 'download') {
        await deleteDownload(target.id);
        showNotification(`Deleted download: ${target.name}`);
      } else {
        await deleteGalleryItem(target.id);
        showNotification(`Deleted gallery item: ${target.name}`);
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
                Media & Resources
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Downloads & Photo Gallery Manager
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Manage public downloadable forms, official prospectuses, and research gallery archives.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {activeTab === 'downloads' ? (
              <button
                onClick={() => {
                  setEditingDl(null);
                  setDlTitle('');
                  setDlFileName('');
                  setDlUrl('');
                  setIsAddDlOpen(true);
                }}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-lg shadow-blue-600/30 flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Download Item</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  setEditingGal(null);
                  setGalTitle('');
                  setGalCaption('');
                  setGalUrl('');
                  setIsAddGalOpen(true);
                }}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-lg shadow-blue-600/30 flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Photo to Gallery</span>
              </button>
            )}
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-2 pt-6">
          <button
            onClick={() => setActiveTab('downloads')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'downloads'
                ? 'bg-blue-600 text-white'
                : 'bg-white/[0.04] text-slate-400 hover:text-white'
            }`}
          >
            <Download className="w-3.5 h-3.5" />
            <span>Downloads & Forms ({downloads.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('gallery')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'gallery'
                ? 'bg-blue-600 text-white'
                : 'bg-white/[0.04] text-slate-400 hover:text-white'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" />
            <span>Photo Gallery ({galleryItems.length})</span>
          </button>
        </div>
      </div>

      {/* DOWNLOADS TAB */}
      {activeTab === 'downloads' && (
        <div className="space-y-3">
          {downloads.map(dl => (
            <div
              key={dl.id}
              className="p-4 rounded-xl bg-slate-900/70 border border-white/[0.08] hover:border-white/[0.14] transition-all shadow-md flex items-center justify-between gap-4"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-blue-500/20 text-blue-300">
                    {dl.category}
                  </span>
                  <h4 className="text-xs sm:text-sm font-bold text-white truncate max-w-md">
                    {dl.title}
                  </h4>
                </div>
                <div className="flex items-center gap-3 text-[11px] text-slate-400">
                  <span className="flex items-center gap-1">
                    <FileText className="w-3 h-3 text-emerald-400" />
                    {dl.fileName}
                  </span>
                  {dl.fileSize && <span>({dl.fileSize})</span>}
                </div>
              </div>

              <div className="flex items-center gap-1.5 flex-shrink-0">
                {dl.fileUrl && (
                  <a
                    href={dl.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-lg bg-white/[0.05] hover:bg-blue-600/20 text-slate-400 hover:text-blue-300 transition-colors"
                    title="Open / Preview Link"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                <button
                  onClick={() => {
                    setEditingDl(dl);
                    setDlTitle(dl.title);
                    setDlCategory(dl.category);
                    setDlFileName(dl.fileName);
                    setDlSize(dl.fileSize || '');
                    setDlUrl(dl.fileUrl || '');
                  }}
                  className="p-1.5 rounded-lg bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 transition-colors cursor-pointer"
                  title="Edit Download"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setItemToDelete({ type: 'download', id: dl.id, name: dl.title })}
                  className="p-1.5 rounded-lg bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 transition-colors cursor-pointer"
                  title="Delete Download"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* GALLERY TAB */}
      {activeTab === 'gallery' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {galleryItems.map(item => (
            <div
              key={item.id}
              className="rounded-2xl bg-slate-900/70 border border-white/[0.08] hover:border-white/[0.14] overflow-hidden transition-all shadow-xl flex flex-col"
            >
              <div className="relative h-44 bg-black/50 overflow-hidden flex items-center justify-center">
                {item.url ? (
                  <img src={item.url} alt={item.title} className="w-full h-full object-cover" />
                ) : (
                  <ImageIcon className="w-8 h-8 text-slate-500" />
                )}
                <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/60 backdrop-blur-md text-[10px] font-bold text-white uppercase">
                  {item.category}
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-white truncate">{item.title}</h4>
                  <p className="text-[11px] text-slate-400 line-clamp-2 mt-0.5">{item.caption}</p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-white/[0.06] text-[11px] text-slate-500">
                  <span>{item.date}</span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => {
                        setEditingGal(item);
                        setGalTitle(item.title);
                        setGalCategory(item.category);
                        setGalCaption(item.caption || '');
                        setGalUrl(item.url);
                        setGalDate(item.date || '');
                      }}
                      className="p-1 rounded text-slate-400 hover:text-white cursor-pointer"
                      title="Edit"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => setItemToDelete({ type: 'gallery', id: item.id, name: item.title })}
                      className="p-1 rounded text-slate-400 hover:text-rose-400 cursor-pointer"
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* DOWNLOAD MODAL */}
      {(isAddDlOpen || editingDl) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-lg rounded-2xl bg-slate-900 border border-blue-500/40 p-6 shadow-2xl space-y-4 text-slate-100">
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Download className="w-4 h-4 text-blue-400" />
                {editingDl ? 'Edit Download Item' : 'Add Download Item'}
              </h3>
              <button
                onClick={() => {
                  setIsAddDlOpen(false);
                  setEditingDl(null);
                }}
                className="p-1 rounded text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveDownload} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Document Title *</label>
                <input
                  type="text"
                  required
                  value={dlTitle}
                  onChange={e => setDlTitle(e.target.value)}
                  placeholder="e.g. Central Instrumentation Facility (CIF) Requisition Form"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Category</label>
                  <select
                    value={dlCategory}
                    onChange={e => setDlCategory(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                  >
                    <option value="Forms" className="bg-slate-900 text-white">Forms</option>
                    <option value="Reports" className="bg-slate-900 text-white">Reports</option>
                    <option value="Academic" className="bg-slate-900 text-white">Academic</option>
                    <option value="Prospectus" className="bg-slate-900 text-white">Prospectus</option>
                    <option value="General" className="bg-slate-900 text-white">General</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">File Size</label>
                  <input
                    type="text"
                    value={dlSize}
                    onChange={e => setDlSize(e.target.value)}
                    placeholder="e.g. 1.2 MB"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">File Document (Upload or specify name) *</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={dlFileName}
                    onChange={e => setDlFileName(e.target.value)}
                    placeholder="MDRC_Form_2026.pdf"
                    className="flex-1 px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                  <label className="px-3 py-2 rounded-xl bg-emerald-600/20 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center gap-1 cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload</span>
                    <input type="file" onChange={handleDlFileUpload} className="hidden" />
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setIsAddDlOpen(false);
                    setEditingDl(null);
                  }}
                  className="px-4 py-1.5 rounded-xl bg-white/5 text-xs text-slate-300 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white shadow-lg shadow-blue-600/30 cursor-pointer"
                >
                  {editingDl ? 'Save Updates' : 'Add Item'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* GALLERY MODAL */}
      {(isAddGalOpen || editingGal) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-lg rounded-2xl bg-slate-900 border border-blue-500/40 p-6 shadow-2xl space-y-4 text-slate-100">
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-blue-400" />
                {editingGal ? 'Edit Gallery Asset' : 'Add Gallery Asset'}
              </h3>
              <button
                onClick={() => {
                  setIsAddGalOpen(false);
                  setEditingGal(null);
                }}
                className="p-1 rounded text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveGallery} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Photo Title *</label>
                <input
                  type="text"
                  required
                  value={galTitle}
                  onChange={e => setGalTitle(e.target.value)}
                  placeholder="e.g. Scanning Electron Microscope Installation"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Category</label>
                  <input
                    type="text"
                    value={galCategory}
                    onChange={e => setGalCategory(e.target.value)}
                    placeholder="Laboratories / Seminars / Campus"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Date / Month</label>
                  <input
                    type="text"
                    value={galDate}
                    onChange={e => setGalDate(e.target.value)}
                    placeholder="Sep 2026"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Caption / Notes</label>
                <textarea
                  rows={2}
                  value={galCaption}
                  onChange={e => setGalCaption(e.target.value)}
                  placeholder="Brief description of the photograph..."
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Photograph Image *</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={galUrl}
                    onChange={e => setGalUrl(e.target.value)}
                    placeholder="https://... or upload file"
                    className="flex-1 px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                  <label className="px-3 py-2 rounded-xl bg-emerald-600/20 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center gap-1 cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload</span>
                    <input type="file" accept="image/*" onChange={handleGalFileUpload} className="hidden" />
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setIsAddGalOpen(false);
                    setEditingGal(null);
                  }}
                  className="px-4 py-1.5 rounded-xl bg-white/5 text-xs text-slate-300 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white shadow-lg shadow-blue-600/30 cursor-pointer"
                >
                  {editingGal ? 'Save Updates' : 'Add Photo'}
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
