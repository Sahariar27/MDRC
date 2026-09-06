import React, { useState, useMemo } from 'react';
import { useData } from '../../context/DataContext';
import { MediaItem } from '../../types';
import { uploadFileToStorage } from '../../lib/storageHelper';
import {
  Upload,
  Image as ImageIcon,
  FileText,
  Trash2,
  Copy,
  Check,
  Search,
  Grid,
  List,
  ExternalLink,
  Eye,
  RefreshCw,
  Sliders,
  AlertCircle,
  X,
  Download
} from 'lucide-react';

interface MediaManagerProps {
  showNotification: (msg: string) => void;
}

export const MediaManager: React.FC<MediaManagerProps> = ({ showNotification }) => {
  const { 
    mediaItems, 
    addMediaItem, 
    updateMediaItem, 
    deleteMediaItem, 
    sliderImages, 
    updateSliderImage 
  } = useData();

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filterType, setFilterType] = useState<'all' | 'slider' | 'image' | 'document'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [uploadError, setUploadError] = useState<string | null>(null);
  
  // Modals
  const [previewItem, setPreviewItem] = useState<MediaItem | null>(null);
  const [itemToDelete, setItemToDelete] = useState<MediaItem | null>(null);
  const [assignSliderItem, setAssignSliderItem] = useState<MediaItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // File Upload Handling
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError(null);
    if (!e.target.files || e.target.files.length === 0) return;

    const files = Array.from(e.target.files) as File[];
    const MAX_SIZE = 10 * 1024 * 1024; // 10MB

    const allowedTypes = [
      'image/jpeg',
      'image/png',
      'image/webp',
      'image/svg+xml',
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-excel',
      'text/plain'
    ];

    for (const file of files) {
      if (file.size > MAX_SIZE) {
        setUploadError(`File "${file.name}" exceeds 10MB limit.`);
        continue;
      }

      const isImg = file.type.startsWith('image/');
      const isDoc = file.type.startsWith('application/') || file.type.startsWith('text/');

      if (!isImg && !isDoc) {
        setUploadError(`Unsupported file format for "${file.name}". Allowed: JPEG, PNG, WebP, SVG, PDF, DOCX.`);
        continue;
      }

      try {
        showNotification(`Uploading ${file.name} to storage...`);
        const res = await uploadFileToStorage(file, isImg ? 'images' : 'documents', file.name);
        await addMediaItem({
          name: res.fileName,
          type: isImg ? 'image' : 'document',
          url: res.url,
          size: res.fileSize,
          fileType: file.type,
          tag: isImg ? 'image' : 'document'
        });
        showNotification(`Uploaded: ${file.name}`);
      } catch (err) {
        console.error('Media upload error:', err);
        showNotification(`Upload failed for ${file.name}`);
      }
    }

    e.target.value = '';
  };

  // Replace existing media item
  const handleReplaceFile = async (item: MediaItem, e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !e.target.files[0]) return;
    const file = e.target.files[0];

    try {
      showNotification(`Uploading replacement file...`);
      const isImg = file.type.startsWith('image/');
      const res = await uploadFileToStorage(file, isImg ? 'images' : 'documents', file.name);
      
      await updateMediaItem(item.id, {
        name: res.fileName,
        url: res.url,
        size: res.fileSize,
        fileType: file.type
      });

      // If this item was linked to a slider slot, update that slider slot too!
      if (item.slotNumber) {
        const matchingSlot = sliderImages.find(s => s.slotNumber === item.slotNumber);
        if (matchingSlot) {
          await updateSliderImage(matchingSlot.id, { imageUrl: res.url });
        }
      }

      showNotification(`Replaced file for ${item.name}`);
    } catch (err) {
      console.error('Media replace error:', err);
      showNotification(`Replacement failed`);
    } finally {
      e.target.value = '';
    }
  };

  // Copy link
  const handleCopyLink = (url: string, id: string) => {
    if (!url) {
      showNotification('No link available for this file');
      return;
    }
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    showNotification('Media reference URL copied to clipboard');
    setTimeout(() => setCopiedId(null), 2500);
  };

  // Assign to Slider Slot
  const handleAssignToSlot = async (slotNumber: string) => {
    if (!assignSliderItem) return;
    const slot = sliderImages.find(s => s.slotNumber === slotNumber);
    try {
      if (slot) {
        await updateSliderImage(slot.id, { imageUrl: assignSliderItem.url });
        await updateMediaItem(assignSliderItem.id, { slotNumber, tag: 'slider' });
        showNotification(`Assigned "${assignSliderItem.name}" to Homepage Slider ${slotNumber}`);
      }
      setAssignSliderItem(null);
    } catch (err) {
      console.error('Failed to assign slider slot:', err);
      showNotification('Failed to assign slider slot in Firebase.');
    }
  };

  // Filtered Media
  const filteredMedia = useMemo(() => {
    return mediaItems.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.slotNumber && item.slotNumber.toLowerCase().includes(searchQuery.toLowerCase()));

      if (!matchesSearch) return false;
      if (filterType === 'all') return true;
      if (filterType === 'slider') return item.tag === 'slider' || !!item.slotNumber;
      if (filterType === 'image') return item.type === 'image';
      if (filterType === 'document') return item.type === 'document';
      return true;
    });
  }, [mediaItems, searchQuery, filterType]);

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="p-6 rounded-2xl bg-slate-900/60 border border-white/[0.08] shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">
                Centralized Media Repository
              </span>
              <span className="px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 text-[10px] font-bold">
                {mediaItems.length} Assets
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Media & Document Manager
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Upload, preview, replace, and organize all website images and documents. Slider slots (IMG 01–05) are clearly tagged.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <label className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 cursor-pointer">
              <Upload className="w-4 h-4" />
              <span>Upload New Media</span>
              <input
                type="file"
                multiple
                accept="image/*,.pdf,.doc,.docx,.xls,.xlsx,.txt"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          </div>
        </div>

        {uploadError && (
          <div className="mt-4 p-3 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{uploadError}</span>
          </div>
        )}

        {/* Filter & View Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-6">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setFilterType('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                filterType === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white/[0.04] text-slate-400 hover:text-white'
              }`}
            >
              All Assets ({mediaItems.length})
            </button>
            <button
              onClick={() => setFilterType('slider')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
                filterType === 'slider'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white/[0.04] text-slate-400 hover:text-white'
              }`}
            >
              <Sliders className="w-3 h-3" />
              <span>Slider Images (IMG 01–05)</span>
            </button>
            <button
              onClick={() => setFilterType('image')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                filterType === 'image'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white/[0.04] text-slate-400 hover:text-white'
              }`}
            >
              All Images
            </button>
            <button
              onClick={() => setFilterType('document')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                filterType === 'document'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white/[0.04] text-slate-400 hover:text-white'
              }`}
            >
              Documents & Circulars
            </button>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative flex-1 sm:w-60">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search media files..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-black/30 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="flex items-center p-1 rounded-xl bg-black/30 border border-white/10">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg transition-colors ${
                  viewMode === 'grid' ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white'
                }`}
                title="Grid View"
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-lg transition-colors ${
                  viewMode === 'list' ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white'
                }`}
                title="List View"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Media Grid or List */}
      {filteredMedia.length === 0 ? (
        <div className="p-16 rounded-2xl bg-slate-900/40 border border-white/[0.06] text-center text-slate-400">
          <ImageIcon className="w-10 h-10 mx-auto mb-3 text-slate-500" />
          <p className="text-sm font-semibold text-white">No media files found</p>
          <p className="text-xs text-slate-500 mt-1">Upload files using the button above or modify your filters.</p>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredMedia.map((item) => {
            const isSlider = item.slotNumber || item.tag === 'slider';

            return (
              <div
                key={item.id}
                className="group rounded-2xl bg-slate-900/70 border border-white/[0.08] hover:border-blue-500/40 overflow-hidden transition-all shadow-lg flex flex-col"
              >
                {/* Thumbnail */}
                <div className="relative h-40 bg-black/50 overflow-hidden flex items-center justify-center border-b border-white/[0.06]">
                  {item.type === 'image' && item.url ? (
                    <img
                      src={item.url}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="p-6 text-center space-y-2">
                      <FileText className="w-10 h-10 text-blue-400 mx-auto opacity-75" />
                      <span className="text-[10px] text-slate-400 uppercase font-mono block">
                        {item.fileType?.split('/')[1] || 'Document'}
                      </span>
                    </div>
                  )}

                  {/* Slot badge if slider */}
                  {item.slotNumber && (
                    <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-md bg-blue-600/90 backdrop-blur-md text-white text-[11px] font-black tracking-wider shadow-md">
                      {item.slotNumber}
                    </div>
                  )}

                  {/* Quick Action Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <button
                      onClick={() => setPreviewItem(item)}
                      className="p-2 rounded-xl bg-white/20 hover:bg-white/30 text-white backdrop-blur-md transition-colors"
                      title="Preview"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    {item.type === 'image' && (
                      <button
                        onClick={() => setAssignSliderItem(item)}
                        className="p-2 rounded-xl bg-blue-600/80 hover:bg-blue-600 text-white backdrop-blur-md transition-colors"
                        title="Assign to Homepage Slider"
                      >
                        <Sliders className="w-4 h-4" />
                      </button>
                    )}
                    <label className="p-2 rounded-xl bg-emerald-600/80 hover:bg-emerald-600 text-white backdrop-blur-md transition-colors cursor-pointer" title="Replace File">
                      <RefreshCw className="w-4 h-4" />
                      <input
                        type="file"
                        onChange={(e) => handleReplaceFile(item, e)}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>

                {/* Details */}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h4 className="text-xs font-bold text-white tracking-tight line-clamp-1" title={item.name}>
                      {item.name}
                    </h4>
                    <div className="flex items-center justify-between text-[11px] text-slate-400 mt-1">
                      <span>{item.size || 'Unknown size'}</span>
                      <span>{item.uploadedAt}</span>
                    </div>
                  </div>

                  {/* Action row */}
                  <div className="flex items-center justify-between pt-2 border-t border-white/[0.06]">
                    <button
                      onClick={() => handleCopyLink(item.url, item.id)}
                      className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-white transition-colors"
                    >
                      {copiedId === item.id ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-400" />
                          <span className="text-emerald-400">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy Link</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => setItemToDelete(item)}
                      className="p-1 rounded text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                      title="Delete Asset"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* List View */
        <div className="rounded-2xl bg-slate-900/60 border border-white/[0.08] overflow-hidden shadow-xl divide-y divide-white/[0.06]">
          {filteredMedia.map((item) => (
            <div
              key={item.id}
              className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-white/[0.02] transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-12 h-12 rounded-xl bg-black/40 border border-white/10 flex-shrink-0 overflow-hidden flex items-center justify-center">
                  {item.type === 'image' && item.url ? (
                    <img src={item.url} alt={item.name} className="w-full h-full object-cover" />
                  ) : (
                    <FileText className="w-5 h-5 text-blue-400" />
                  )}
                </div>

                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-bold text-white truncate max-w-md">
                      {item.name}
                    </h4>
                    {item.slotNumber && (
                      <span className="px-2 py-0.5 rounded bg-blue-600 text-white text-[10px] font-black">
                        {item.slotNumber}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-[11px] text-slate-400">
                    <span>{item.type.toUpperCase()}</span>
                    <span>•</span>
                    <span>{item.size}</span>
                    <span>•</span>
                    <span>Uploaded: {item.uploadedAt}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-auto">
                <button
                  onClick={() => setPreviewItem(item)}
                  className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white transition-colors"
                  title="Preview"
                >
                  <Eye className="w-4 h-4" />
                </button>

                {item.type === 'image' && (
                  <button
                    onClick={() => setAssignSliderItem(item)}
                    className="p-2 rounded-lg bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 hover:text-white transition-colors"
                    title="Assign to Slider Slot"
                  >
                    <Sliders className="w-4 h-4" />
                  </button>
                )}

                <button
                  onClick={() => handleCopyLink(item.url, item.id)}
                  className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white transition-colors"
                  title="Copy URL"
                >
                  {copiedId === item.id ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>

                <button
                  onClick={() => setItemToDelete(item)}
                  className="p-2 rounded-lg bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 hover:text-white transition-colors"
                  title="Delete Asset"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ASSIGN TO SLIDER MODAL */}
      {assignSliderItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-md rounded-2xl bg-slate-900 border border-blue-500/40 p-6 shadow-2xl space-y-4 text-slate-100">
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Sliders className="w-4 h-4 text-blue-400" />
                Assign to Homepage Slider
              </h3>
              <button
                onClick={() => setAssignSliderItem(null)}
                className="p-1 rounded text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-300">
              Choose which Homepage Slider slot will display <strong className="text-white">"{assignSliderItem.name}"</strong>:
            </p>

            <div className="space-y-2 pt-2">
              {sliderImages.map((slot) => (
                <button
                  key={slot.id}
                  onClick={() => handleAssignToSlot(slot.slotNumber)}
                  className="w-full p-3 rounded-xl bg-black/30 hover:bg-blue-600/20 border border-white/10 hover:border-blue-500/40 text-left transition-colors flex items-center justify-between cursor-pointer"
                >
                  <div>
                    <span className="font-mono text-xs font-bold text-blue-400 block">
                      {slot.slotNumber}
                    </span>
                    <span className="text-xs font-semibold text-white">
                      {slot.title}
                    </span>
                  </div>
                  <span className="text-xs text-slate-400 hover:text-white">
                    Apply →
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* PREVIEW MODAL */}
      {previewItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-2xl rounded-2xl bg-slate-900 border border-white/20 p-6 shadow-2xl space-y-4 text-slate-100">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div>
                <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest block">
                  Media Preview
                </span>
                <h3 className="text-base font-bold text-white truncate max-w-lg">
                  {previewItem.name}
                </h3>
              </div>
              <button
                onClick={() => setPreviewItem(null)}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto flex items-center justify-center rounded-xl bg-black/40 border border-white/10 p-4">
              {previewItem.type === 'image' && previewItem.url ? (
                <img
                  src={previewItem.url}
                  alt={previewItem.name}
                  className="max-h-[55vh] object-contain rounded-lg"
                />
              ) : (
                <div className="p-8 text-center space-y-3">
                  <FileText className="w-16 h-16 text-blue-400 mx-auto" />
                  <p className="text-sm font-semibold text-white">{previewItem.name}</p>
                  <p className="text-xs text-slate-400">{previewItem.size}</p>
                  {previewItem.url && (
                    <a
                      href={previewItem.url}
                      download={previewItem.name}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-lg"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download File</span>
                    </a>
                  )}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-xs text-slate-400">
                {previewItem.slotNumber ? `Linked to Slot: ${previewItem.slotNumber}` : 'General Asset'}
              </span>
              <button
                onClick={() => setPreviewItem(null)}
                className="px-4 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DELETE MODAL */}
      {itemToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-md rounded-2xl bg-slate-900 border border-rose-500/40 p-6 shadow-2xl space-y-4 text-slate-100">
            <div className="flex items-center gap-3 text-rose-400">
              <AlertCircle className="w-6 h-6" />
              <h3 className="text-base font-bold text-white">Delete Media Asset</h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Are you sure you want to delete <strong className="text-white">"{itemToDelete.name}"</strong>? If this asset is used on the website, it will be unlinked.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setItemToDelete(null)}
                className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-300"
              >
                Cancel
              </button>
              <button
                onClick={async () => {
                  try {
                    await deleteMediaItem(itemToDelete.id);
                    showNotification(`Deleted ${itemToDelete.name}`);
                    setItemToDelete(null);
                  } catch (err) {
                    console.error('Failed to delete media item:', err);
                    showNotification('Failed to delete media item from Firebase.');
                  }
                }}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-xs font-bold text-white shadow-lg shadow-rose-600/30"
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
