import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { SliderImage } from '../../types';
import { uploadFileToStorage } from '../../lib/storageHelper';
import {
  Image as ImageIcon,
  Upload,
  Trash2,
  ArrowUp,
  ArrowDown,
  Plus,
  Edit2,
  Check,
  X,
  RefreshCw,
  Eye,
  Sliders,
  AlertCircle
} from 'lucide-react';

interface SliderImagesManagerProps {
  showNotification: (msg: string) => void;
}

export const SliderImagesManager: React.FC<SliderImagesManagerProps> = ({ showNotification }) => {
  const { 
    sliderImages, 
    updateSliderImage, 
    addSliderSlot, 
    deleteSliderSlot, 
    reorderSliderImages 
  } = useData();

  const [editingSlotId, setEditingSlotId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editCaption, setEditCaption] = useState('');
  const [editUrl, setEditUrl] = useState('');
  const [editShowcaseText, setEditShowcaseText] = useState('');
  const [isAddingSlot, setIsAddingSlot] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCaption, setNewCaption] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [newShowcaseText, setNewShowcaseText] = useState('');

  const handleStartEdit = (slot: SliderImage) => {
    setEditingSlotId(slot.id);
    setEditTitle(slot.title);
    setEditCaption(slot.caption || '');
    setEditUrl(slot.imageUrl || '');
    setEditShowcaseText(slot.showcaseText || '');
  };

  const handleSaveEdit = async (id: string) => {
    try {
      await updateSliderImage(id, {
        title: editTitle.trim(),
        caption: editCaption.trim(),
        imageUrl: editUrl.trim(),
        showcaseText: editShowcaseText.trim()
      });
      setEditingSlotId(null);
      showNotification(`Slider image updated.`);
    } catch (err) {
      console.error('Failed to update slider image:', err);
      showNotification(`Failed to save slider update to Firebase.`);
    }
  };

  // Upload direct image
  const handleUploadImage = async (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !e.target.files[0]) return;
    const file = e.target.files[0];

    try {
      showNotification(`Uploading photo to storage...`);
      const res = await uploadFileToStorage(file, 'slider', `slider_${id}`);
      await updateSliderImage(id, { imageUrl: res.url });
      showNotification(`Uploaded new photo for slider slot.`);
    } catch (err) {
      console.error('Slider photo upload error:', err);
      showNotification(`Upload failed. Check connection.`);
    } finally {
      e.target.value = '';
    }
  };

  // Move up/down
  const handleMove = async (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= sliderImages.length) return;

    const newArr = [...sliderImages];
    const temp = newArr[index];
    newArr[index] = newArr[targetIndex];
    newArr[targetIndex] = temp;

    // Renumber slots nicely
    const renumbered = newArr.map((item, idx) => ({
      ...item,
      slotNumber: idx + 1 < 10 ? `IMG 0${idx + 1}` : `IMG ${idx + 1}`
    }));

    try {
      await reorderSliderImages(renumbered);
      showNotification('Slider slot order updated.');
    } catch (err) {
      console.error('Failed to reorder slider slots:', err);
      showNotification('Failed to update slot order in Firebase.');
    }
  };

  // Add slot
  const handleAddSlot = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const nextIndex = sliderImages.length + 1;
    const slotNumber = nextIndex < 10 ? `IMG 0${nextIndex}` : `IMG ${nextIndex}`;

    try {
      await addSliderSlot({
        slotNumber,
        title: newTitle.trim(),
        caption: newCaption.trim(),
        imageUrl: newUrl.trim(),
        showcaseText: newShowcaseText.trim()
      });

      setNewTitle('');
      setNewCaption('');
      setNewUrl('');
      setNewShowcaseText('');
      setIsAddingSlot(false);
      showNotification(`Added ${slotNumber} to homepage slider.`);
    } catch (err) {
      console.error('Failed to add slider slot:', err);
      showNotification('Failed to add slot to Firebase.');
    }
  };

  // Delete slot
  const handleDeleteSlot = async (slot: SliderImage) => {
    if (sliderImages.length <= 1) {
      alert('The homepage slider requires at least one image slot.');
      return;
    }
    if (window.confirm(`Delete slider slot ${slot.slotNumber} ("${slot.title}")?`)) {
      try {
        await deleteSliderSlot(slot.id);
        showNotification(`Deleted ${slot.slotNumber}`);
      } catch (err) {
        console.error('Failed to delete slider slot:', err);
        showNotification('Failed to delete slider slot from Firebase.');
      }
    }
  };

  // Clear to placeholder
  const handleClearImage = async (id: string, slotNumber: string) => {
    try {
      await updateSliderImage(id, { imageUrl: '' });
      showNotification(`Reverted ${slotNumber} to clean numbered slot.`);
    } catch (err) {
      console.error('Failed to clear slider image:', err);
      showNotification('Failed to update slider in Firebase.');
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
                Homepage Visual Banner
              </span>
              <span className="px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 text-[10px] font-bold">
                {sliderImages.length} Active Slots
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Homepage Slider Manager
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Upload, replace, reorder, and configure the slides appearing on the main MDRC homepage.
            </p>
          </div>

          <button
            onClick={() => setIsAddingSlot(true)}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-lg shadow-blue-600/30 flex items-center gap-2 cursor-pointer self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Slider Slot</span>
          </button>
        </div>
      </div>

      {/* Slots List */}
      <div className="space-y-4">
        {sliderImages.map((slot, index) => {
          const isEditing = editingSlotId === slot.id;

          return (
            <div
              key={slot.id}
              className="p-5 rounded-2xl bg-slate-900/70 border border-white/[0.08] hover:border-white/[0.14] transition-all shadow-xl"
            >
              {isEditing ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-white/10">
                    <span className="text-xs font-bold text-blue-400">
                      Editing {slot.slotNumber}
                    </span>
                    <button
                      onClick={() => setEditingSlotId(null)}
                      className="p-1 rounded text-slate-400 hover:text-white"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] font-semibold text-slate-300 block mb-1">
                        Slide Title *
                      </label>
                      <input
                        type="text"
                        value={editTitle}
                        onChange={e => setEditTitle(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-semibold text-slate-300 block mb-1">
                        Slide Subtitle / Caption
                      </label>
                      <input
                        type="text"
                        value={editCaption}
                        onChange={e => setEditCaption(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="text-[11px] font-semibold text-slate-300 block mb-1">
                        Image URL (or use file upload below)
                      </label>
                      <input
                        type="text"
                        value={editUrl}
                        onChange={e => setEditUrl(e.target.value)}
                        placeholder="https://... or data:image/..."
                        className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="text-[11px] font-semibold text-slate-300 block mb-1 flex items-center justify-between">
                        <span>Showcase Text (Below Slider Status Bar)</span>
                        <span className="text-[10px] text-slate-400 font-normal">Optional per-image</span>
                      </label>
                      <input
                        type="text"
                        value={editShowcaseText}
                        onChange={e => setEditShowcaseText(e.target.value)}
                        placeholder="Default: MDRC Showcase / Research & Academic Showcase"
                        className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500 placeholder:text-slate-600"
                      />
                      <p className="text-[10px] text-slate-400 mt-1">
                        Custom text displayed in the bottom bar below the slider when this slide is active. Changes dynamically with this slide on the main page.
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      onClick={() => setEditingSlotId(null)}
                      className="px-3 py-1.5 rounded-xl bg-white/5 text-xs text-slate-300 hover:text-white"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => handleSaveEdit(slot.id)}
                      className="px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white shadow-md flex items-center gap-1.5"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Save Changes</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  {/* Left: Thumbnail & Details */}
                  <div className="flex items-center gap-4 min-w-0">
                    {/* Thumbnail */}
                    <div className="relative w-28 h-20 sm:w-36 sm:h-24 rounded-xl bg-black/50 border border-white/10 overflow-hidden flex-shrink-0 flex items-center justify-center">
                      {slot.imageUrl ? (
                        <img
                          src={slot.imageUrl}
                          alt={slot.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="text-center p-2">
                          <ImageIcon className="w-6 h-6 text-slate-500 mx-auto" />
                          <span className="text-[10px] text-slate-500 font-mono block mt-1">
                            No Photo
                          </span>
                        </div>
                      )}
                      <div className="absolute top-1.5 left-1.5 px-2 py-0.5 rounded bg-blue-600 text-white text-[10px] font-black tracking-wider shadow">
                        {slot.slotNumber}
                      </div>
                    </div>

                    {/* Info */}
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-blue-400">
                          {slot.slotNumber}
                        </span>
                        <h4 className="text-sm font-bold text-white truncate max-w-md">
                          {slot.title}
                        </h4>
                      </div>
                      <p className="text-xs text-slate-400 line-clamp-1">
                        {slot.caption || 'No caption set'}
                      </p>
                      <div className="flex flex-wrap items-center gap-2 pt-0.5">
                        <span className="text-[11px] text-slate-500">
                          {slot.imageUrl ? 'Photo Loaded' : 'Clean Numbered Placeholder Active'}
                        </span>
                        <span className="text-slate-600 text-xs">•</span>
                        <div className="flex items-center gap-1.5 text-[11px]">
                          <span className="text-slate-400">Below text:</span>
                          {slot.showcaseText ? (
                            <span className="px-2 py-0.5 rounded bg-blue-500/15 border border-blue-500/30 text-blue-300 font-medium text-[10px]">
                              {slot.showcaseText}
                            </span>
                          ) : (
                            <span className="text-slate-500 italic text-[10px]">
                              MDRC Showcase (Default)
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right: Actions */}
                  <div className="flex flex-wrap items-center gap-2 self-end md:self-auto flex-shrink-0">
                    {/* Reorder Buttons */}
                    <div className="flex items-center p-1 rounded-xl bg-black/30 border border-white/10">
                      <button
                        onClick={() => handleMove(index, 'up')}
                        disabled={index === 0}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-white disabled:opacity-20 transition-colors"
                        title="Move Slide Up"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleMove(index, 'down')}
                        disabled={index === sliderImages.length - 1}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-white disabled:opacity-20 transition-colors"
                        title="Move Slide Down"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Upload button */}
                    <label className="px-3 py-1.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload Photo</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleUploadImage(slot.id, e)}
                        className="hidden"
                      />
                    </label>

                    {/* Clear button if has image */}
                    {slot.imageUrl && (
                      <button
                        onClick={() => handleClearImage(slot.id, slot.slotNumber)}
                        className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-slate-400 hover:text-amber-300 border border-white/[0.06] text-xs transition-colors"
                        title="Reset to Numbered Placeholder"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                      </button>
                    )}

                    {/* Edit button */}
                    <button
                      onClick={() => handleStartEdit(slot)}
                      className="p-2 rounded-xl bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/30 text-blue-300 hover:text-white transition-colors"
                      title="Edit Title & Caption"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>

                    {/* Delete button */}
                    <button
                      onClick={() => handleDeleteSlot(slot)}
                      className="p-2 rounded-xl bg-rose-600/20 hover:bg-rose-600/30 border border-rose-500/30 text-rose-300 hover:text-white transition-colors"
                      title="Delete Slide Slot"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* ADD NEW SLIDER SLOT MODAL */}
      {isAddingSlot && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-lg rounded-2xl bg-slate-900 border border-blue-500/40 p-6 shadow-2xl space-y-4 text-slate-100">
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Plus className="w-4 h-4 text-blue-400" />
                Add New Homepage Slider Slot
              </h3>
              <button
                onClick={() => setIsAddingSlot(false)}
                className="p-1 rounded text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddSlot} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Slide Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Advanced Nanomaterials Synthesis Laboratory"
                  value={newTitle}
                  onChange={e => setNewTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Subtitle / Caption
                </label>
                <input
                  type="text"
                  placeholder="e.g. Fostering multidisciplinary discovery and technology transfer"
                  value={newCaption}
                  onChange={e => setNewCaption(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Image URL (Optional)
                </label>
                <input
                  type="text"
                  placeholder="https://... or leave empty for clean numbered placeholder"
                  value={newUrl}
                  onChange={e => setNewUrl(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1 flex items-center justify-between">
                  <span>Showcase Text (Below Slider Bar)</span>
                  <span className="text-[10px] text-slate-400 font-normal">Optional</span>
                </label>
                <input
                  type="text"
                  placeholder="Leave empty for default 'MDRC Showcase' or enter custom text"
                  value={newShowcaseText}
                  onChange={e => setNewShowcaseText(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500 placeholder:text-slate-600"
                />
                <p className="text-[10px] text-slate-400 mt-1">
                  Custom label shown in the bottom bar below the slider when this image is active.
                </p>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setIsAddingSlot(false)}
                  className="px-4 py-2 rounded-xl bg-white/5 text-xs text-slate-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white shadow-lg shadow-blue-600/30"
                >
                  Add Slide Slot
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
