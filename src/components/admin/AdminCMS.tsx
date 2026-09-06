import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { 
  ArrowLeft, 
  SlidersHorizontal, 
  Image as ImageIcon, 
  FileText, 
  Users, 
  UserCheck, 
  CreditCard, 
  BookOpen, 
  AlertCircle, 
  Plus, 
  Trash2, 
  Save, 
  Upload, 
  RefreshCw, 
  Check, 
  ExternalLink,
  ShieldCheck,
  Layers,
  Lock,
  Unlock
} from 'lucide-react';

export const AdminCMS: React.FC = () => {
  const { 
    siteConfig, 
    updateSiteConfig,
    sliderImages, 
    updateSliderImage,
    newsItems, 
    addNewsItem, 
    updateNewsItem, 
    deleteNewsItem,
    coordinator, 
    updateCoordinator,
    facultyList, 
    addFaculty, 
    updateFaculty, 
    deleteFaculty,
    paymentPortal, 
    updatePaymentPortal,
    library, 
    updateLibrary,
    grievances, 
    updateGrievanceStatus,
    resetAllToDefault,
    setActiveView 
  } = useData();

  const [activeTab, setActiveTab] = useState<
    'images' | 'news' | 'homepage' | 'coordinator' | 'faculty' | 'grievances' | 'payment' | 'library'
  >('images');

  const [feedback, setFeedback] = useState<string | null>(null);

  // New news item state
  const [newNews, setNewNews] = useState({
    title: '',
    date: new Date().toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' }),
    shortDescription: '',
    fullContent: '',
    externalLink: '',
    attachmentName: '',
    isPinned: false
  });
  const [isAddingNews, setIsAddingNews] = useState(false);

  // New faculty item state
  const [newFaculty, setNewFaculty] = useState({
    name: '',
    designation: '',
    department: '',
    specialisation: '',
    email: '',
    photoUrl: ''
  });
  const [isAddingFaculty, setIsAddingFaculty] = useState(false);

  const showNotification = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 3500);
  };

  // Image replacement handler (via file upload or URL)
  const handleImageFileUpload = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        if (uploadEvent.target?.result) {
          updateSliderImage(id, {
            imageUrl: uploadEvent.target.result as string
          });
          showNotification(`Image for ${sliderImages.find(i => i.id === id)?.slotNumber} successfully uploaded and updated.`);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClearImage = (id: string) => {
    updateSliderImage(id, { imageUrl: '' });
    showNotification(`Reverted to clean numbered placeholder for ${sliderImages.find(i => i.id === id)?.slotNumber}.`);
  };

  const handleAddNewsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNews.title || !newNews.shortDescription) return;
    addNewsItem({
      title: newNews.title,
      date: newNews.date,
      shortDescription: newNews.shortDescription,
      fullContent: newNews.fullContent || newNews.shortDescription,
      externalLink: newNews.externalLink || undefined,
      attachmentName: newNews.attachmentName || undefined,
      isPinned: newNews.isPinned
    });
    setNewNews({
      title: '',
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' }),
      shortDescription: '',
      fullContent: '',
      externalLink: '',
      attachmentName: '',
      isPinned: false
    });
    setIsAddingNews(false);
    showNotification('New notice successfully published at the top of Latest News.');
  };

  const handleAddFacultySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFaculty.name || !newFaculty.department) return;
    addFaculty(newFaculty);
    setNewFaculty({
      name: '',
      designation: '',
      department: '',
      specialisation: '',
      email: '',
      photoUrl: ''
    });
    setIsAddingFaculty(false);
    showNotification('New faculty member added to the directory.');
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-20">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-white/[0.08]">
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              setActiveView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Exit to Site</span>
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">
                Administration Dashboard
              </span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold">
                Online
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              MDRC Content Management System
            </h1>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => {
              if (window.confirm('Reset all CMS customizations back to the initial default data?')) {
                resetAllToDefault();
                showNotification('All sections reset to initial factory data.');
              }
            }}
            className="px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-rose-500/20 text-slate-400 hover:text-rose-300 border border-white/[0.06] text-xs font-medium transition-colors flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset to Defaults</span>
          </button>
        </div>
      </div>

      {/* Floating Notification */}
      {feedback && (
        <div className="mb-6 p-3.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-medium flex items-center gap-2 animate-in fade-in">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{feedback}</span>
        </div>
      )}

      {/* Tab Navigation */}
      <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-white/[0.03] border border-white/[0.06] mb-8 overflow-x-auto scrollbar-none">
        <button
          onClick={() => setActiveTab('images')}
          className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
            activeTab === 'images'
              ? 'bg-blue-600/30 text-blue-200 border border-blue-500/40 shadow-sm'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <ImageIcon className="w-3.5 h-3.5 text-blue-400" />
          <span>Homepage Images (IMG 01–05)</span>
        </button>

        <button
          onClick={() => setActiveTab('news')}
          className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
            activeTab === 'news'
              ? 'bg-blue-600/30 text-blue-200 border border-blue-500/40 shadow-sm'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <FileText className="w-3.5 h-3.5 text-blue-400" />
          <span>Latest News ({newsItems.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('homepage')}
          className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
            activeTab === 'homepage'
              ? 'bg-blue-600/30 text-blue-200 border border-blue-500/40 shadow-sm'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-blue-400" />
          <span>Homepage Text & Links</span>
        </button>

        <button
          onClick={() => setActiveTab('coordinator')}
          className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
            activeTab === 'coordinator'
              ? 'bg-blue-600/30 text-blue-200 border border-blue-500/40 shadow-sm'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <UserCheck className="w-3.5 h-3.5 text-blue-400" />
          <span>Coordinator</span>
        </button>

        <button
          onClick={() => setActiveTab('faculty')}
          className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
            activeTab === 'faculty'
              ? 'bg-blue-600/30 text-blue-200 border border-blue-500/40 shadow-sm'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Users className="w-3.5 h-3.5 text-blue-400" />
          <span>Faculty Directory ({facultyList.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('grievances')}
          className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
            activeTab === 'grievances'
              ? 'bg-blue-600/30 text-blue-200 border border-blue-500/40 shadow-sm'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <AlertCircle className="w-3.5 h-3.5 text-rose-400" />
          <span>Grievance Logs ({grievances.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('payment')}
          className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
            activeTab === 'payment'
              ? 'bg-blue-600/30 text-blue-200 border border-blue-500/40 shadow-sm'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <CreditCard className="w-3.5 h-3.5 text-emerald-400" />
          <span>Payment Portal</span>
        </button>
      </div>

      {/* TAB 1: IMAGE MANAGEMENT (IMG 01, IMG 02, etc.) */}
      {activeTab === 'images' && (
        <div className="space-y-6">
          <div className="p-4 sm:p-5 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-xs text-blue-200">
            <h3 className="font-bold text-sm text-white mb-1">
              Homepage Slider Image Management
            </h3>
            <p>
              Replace or upload images by corresponding slot numbers (IMG 01, IMG 02, IMG 03, IMG 04, IMG 05). You can upload a photo directly from your device or paste an external image URL. Reverting leaves the clean numbered placeholder intact.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sliderImages.map((img) => (
              <div
                key={img.id}
                className="p-5 rounded-2xl bg-slate-900/50 border border-white/[0.08] flex flex-col justify-between space-y-4"
              >
                {/* Slot Header */}
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold px-3 py-1 rounded-lg bg-blue-600/20 text-blue-300 border border-blue-400/30">
                    {img.slotNumber}
                  </span>
                  <span className="text-xs text-slate-400">
                    {img.imageUrl ? 'Custom Image Active' : 'Numbered Placeholder'}
                  </span>
                </div>

                {/* Preview Frame */}
                <div className="relative w-full aspect-video rounded-xl bg-slate-950/80 border border-white/10 overflow-hidden flex items-center justify-center">
                  {img.imageUrl ? (
                    <img
                      src={img.imageUrl}
                      alt={img.slotNumber}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="text-center p-4">
                      <ImageIcon className="w-8 h-8 text-slate-600 mx-auto mb-1" />
                      <span className="text-xs font-mono font-bold text-blue-400 block">
                        {img.slotNumber}
                      </span>
                      <span className="text-[11px] text-slate-400">Placeholder Slot</span>
                    </div>
                  )}
                </div>

                {/* Title & Caption */}
                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-slate-300 uppercase tracking-wider block">
                    Slot Title
                  </label>
                  <input
                    type="text"
                    value={img.title}
                    onChange={(e) => updateSliderImage(img.id, { title: e.target.value })}
                    className="w-full px-3 py-1.5 rounded-lg bg-black/40 border border-white/10 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                  />

                  <label className="text-[11px] font-semibold text-slate-300 uppercase tracking-wider block mt-2">
                    Slot Caption / Description
                  </label>
                  <input
                    type="text"
                    value={img.caption || ''}
                    onChange={(e) => updateSliderImage(img.id, { caption: e.target.value })}
                    className="w-full px-3 py-1.5 rounded-lg bg-black/40 border border-white/10 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                  />
                </div>

                {/* Direct Image URL input */}
                <div>
                  <label className="text-[11px] font-semibold text-slate-300 uppercase tracking-wider block mb-1">
                    Image URL (Optional)
                  </label>
                  <input
                    type="url"
                    placeholder="https://images.unsplash.com/... or paste image link"
                    value={img.imageUrl || ''}
                    onChange={(e) => updateSliderImage(img.id, { imageUrl: e.target.value })}
                    className="w-full px-3 py-1.5 rounded-lg bg-black/40 border border-white/10 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                  />
                </div>

                {/* Actions: Upload / Clear */}
                <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between gap-3">
                  <label 
                    htmlFor={`upload-file-${img.id}`}
                    className="cursor-pointer px-3.5 py-2 rounded-xl bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 text-xs font-semibold flex items-center gap-1.5 border border-blue-500/30 transition-colors"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Image for {img.slotNumber}</span>
                  </label>
                  <input
                    id={`upload-file-${img.id}`}
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageFileUpload(img.id, e)}
                    className="hidden"
                  />

                  {img.imageUrl && (
                    <button
                      onClick={() => handleClearImage(img.id)}
                      className="px-3 py-2 rounded-xl bg-white/[0.04] hover:bg-rose-500/20 text-slate-400 hover:text-rose-300 text-xs transition-colors"
                    >
                      Revert to Empty
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: LATEST NEWS MANAGEMENT */}
      {activeTab === 'news' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-white">Latest News & Institutional Notices</h3>
              <p className="text-xs text-slate-400">
                Newest news appears at the top. Pinned items are given priority highlight.
              </p>
            </div>

            <button
              onClick={() => setIsAddingNews(!isAddingNews)}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-blue-600/20 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{isAddingNews ? 'Cancel' : 'Publish New Notice'}</span>
            </button>
          </div>

          {/* Add Notice Form */}
          {isAddingNews && (
            <form
              onSubmit={handleAddNewsSubmit}
              className="p-6 rounded-2xl bg-slate-900/70 border border-blue-500/30 space-y-4 animate-in fade-in"
            >
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                Create New Institutional Announcement
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-300 block mb-1">Notice Title *</label>
                  <input
                    type="text"
                    required
                    value={newNews.title}
                    onChange={(e) => setNewNews(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="e.g. Schedule of Central Equipment Maintenance"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="text-xs text-slate-300 block mb-1">Publication Date</label>
                  <input
                    type="text"
                    value={newNews.date}
                    onChange={(e) => setNewNews(prev => ({ ...prev, date: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-300 block mb-1">Short Description (for home card) *</label>
                <input
                  type="text"
                  required
                  value={newNews.shortDescription}
                  onChange={(e) => setNewNews(prev => ({ ...prev, shortDescription: e.target.value }))}
                  placeholder="Summary text visible on the homepage notice listing..."
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
                />
              </div>

              <div>
                <label className="text-xs text-slate-300 block mb-1">Full Detailed Notice Content</label>
                <textarea
                  rows={3}
                  value={newNews.fullContent}
                  onChange={(e) => setNewNews(prev => ({ ...prev, fullContent: e.target.value }))}
                  placeholder="Complete text displayed when users click 'Read More'..."
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
                ></textarea>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-300 block mb-1">Attachment File Name (Optional)</label>
                  <input
                    type="text"
                    value={newNews.attachmentName}
                    onChange={(e) => setNewNews(prev => ({ ...prev, attachmentName: e.target.value }))}
                    placeholder="e.g. Official_Circular_2026.pdf"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="text-xs text-slate-300 block mb-1">External Link (Optional)</label>
                  <input
                    type="url"
                    value={newNews.externalLink}
                    onChange={(e) => setNewNews(prev => ({ ...prev, externalLink: e.target.value }))}
                    placeholder="https://nagalanduniversity.ac.in/..."
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newNews.isPinned}
                    onChange={(e) => setNewNews(prev => ({ ...prev, isPinned: e.target.checked }))}
                    className="rounded border-white/20 bg-slate-950 text-blue-600"
                  />
                  <span>Pin as Important Notice (prioritized at top)</span>
                </label>

                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold cursor-pointer"
                >
                  Publish Notice
                </button>
              </div>
            </form>
          )}

          {/* List of News Items */}
          <div className="space-y-3">
            {newsItems.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-2xl bg-slate-900/40 border border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="space-y-1 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-blue-400 font-bold">
                      #{item.serialNumber}
                    </span>
                    <span className="text-xs text-slate-400 font-medium">
                      {item.date}
                    </span>
                    {item.isPinned && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-500/20 text-blue-300">
                        PINNED
                      </span>
                    )}
                  </div>
                  <h4 className="text-sm font-bold text-white tracking-tight">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-400 line-clamp-1">
                    {item.shortDescription}
                  </p>
                </div>

                <div className="flex items-center space-x-2 self-end sm:self-center">
                  <button
                    onClick={() => {
                      updateNewsItem(item.id, { isPinned: !item.isPinned });
                      showNotification(`Toggled pin status for #${item.serialNumber}`);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      item.isPinned
                        ? 'bg-blue-600/30 text-blue-200 border border-blue-500/40'
                        : 'bg-white/[0.04] text-slate-400 hover:text-white'
                    }`}
                  >
                    {item.isPinned ? 'Unpin' : 'Pin'}
                  </button>

                  <button
                    onClick={() => {
                      if (window.confirm(`Delete notice: "${item.title}"?`)) {
                        deleteNewsItem(item.id);
                        showNotification('Notice removed.');
                      }
                    }}
                    className="p-2 rounded-lg bg-white/[0.04] hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 transition-colors"
                    aria-label="Delete notice"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: HOMEPAGE TEXT & CONFIG */}
      {activeTab === 'homepage' && (
        <div className="p-6 rounded-2xl bg-slate-900/40 border border-white/[0.08] space-y-6">
          <h3 className="text-base font-bold text-white">Homepage Content & External References</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Centre Acronym</label>
              <input
                type="text"
                value={siteConfig.centreName}
                onChange={(e) => updateSiteConfig({ centreName: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Sub-Title</label>
              <input
                type="text"
                value={siteConfig.subTitle}
                onChange={(e) => updateSiteConfig({ subTitle: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">University Name</label>
            <input
              type="text"
              value={siteConfig.universityName}
              onChange={(e) => updateSiteConfig({ universityName: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">
              University Details Genesis URL (Target of "About University" link)
            </label>
            <input
              type="url"
              value={siteConfig.universityUrl}
              onChange={(e) => updateSiteConfig({ universityUrl: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">
              About MDRC — Paragraph 1
            </label>
            <textarea
              rows={3}
              value={siteConfig.aboutP1}
              onChange={(e) => updateSiteConfig({ aboutP1: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
            ></textarea>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">
              About MDRC — Paragraph 2
            </label>
            <textarea
              rows={3}
              value={siteConfig.aboutP2}
              onChange={(e) => updateSiteConfig({ aboutP2: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
            ></textarea>
          </div>

          <div className="pt-2">
            <button
              onClick={() => showNotification('Homepage text configuration updated.')}
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-colors"
            >
              Save Homepage Changes
            </button>
          </div>
        </div>
      )}

      {/* TAB 4: COORDINATOR */}
      {activeTab === 'coordinator' && (
        <div className="p-6 rounded-2xl bg-slate-900/40 border border-white/[0.08] space-y-5">
          <h3 className="text-base font-bold text-white">Coordinator Details</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Name</label>
              <input
                type="text"
                value={coordinator.name}
                onChange={(e) => updateCoordinator({ name: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Designation</label>
              <input
                type="text"
                value={coordinator.designation}
                onChange={(e) => updateCoordinator({ designation: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Short Introduction</label>
            <textarea
              rows={3}
              value={coordinator.shortIntroduction}
              onChange={(e) => updateCoordinator({ shortIntroduction: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
            ></textarea>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Official Email</label>
              <input
                type="email"
                value={coordinator.email}
                onChange={(e) => updateCoordinator({ email: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Official Phone / Ext.</label>
              <input
                type="text"
                value={coordinator.contact || ''}
                onChange={(e) => updateCoordinator({ contact: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Photo URL</label>
            <input
              type="url"
              placeholder="Paste photo URL or leave empty for placeholder"
              value={coordinator.photoUrl || ''}
              onChange={(e) => updateCoordinator({ photoUrl: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
            />
          </div>

          <div className="pt-2">
            <button
              onClick={() => showNotification('Coordinator information saved.')}
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-colors"
            >
              Save Coordinator Information
            </button>
          </div>
        </div>
      )}

      {/* TAB 5: FACULTY DIRECTORY */}
      {activeTab === 'faculty' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-white">Faculty Directory Management</h3>
              <p className="text-xs text-slate-400">
                Add, edit, or remove faculty members listed on the public faculty page.
              </p>
            </div>

            <button
              onClick={() => setIsAddingFaculty(!isAddingFaculty)}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{isAddingFaculty ? 'Cancel' : 'Add Faculty Member'}</span>
            </button>
          </div>

          {/* Add Faculty Form */}
          {isAddingFaculty && (
            <form
              onSubmit={handleAddFacultySubmit}
              className="p-6 rounded-2xl bg-slate-900/70 border border-blue-500/30 space-y-4 animate-in fade-in"
            >
              <h4 className="text-sm font-bold text-white">New Faculty Profile</h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-300 block mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={newFaculty.name}
                    onChange={(e) => setNewFaculty(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="e.g. Dr. Name"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="text-xs text-slate-300 block mb-1">Designation</label>
                  <input
                    type="text"
                    value={newFaculty.designation}
                    onChange={(e) => setNewFaculty(prev => ({ ...prev, designation: e.target.value }))}
                    placeholder="e.g. Assistant Professor"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-300 block mb-1">Department / Discipline *</label>
                  <input
                    type="text"
                    required
                    value={newFaculty.department}
                    onChange={(e) => setNewFaculty(prev => ({ ...prev, department: e.target.value }))}
                    placeholder="e.g. Life Sciences & Biotechnology"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="text-xs text-slate-300 block mb-1">Specialisation</label>
                  <input
                    type="text"
                    value={newFaculty.specialisation}
                    onChange={(e) => setNewFaculty(prev => ({ ...prev, specialisation: e.target.value }))}
                    placeholder="e.g. Plant Molecular Biology"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-300 block mb-1">Official Email</label>
                  <input
                    type="email"
                    value={newFaculty.email}
                    onChange={(e) => setNewFaculty(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="faculty@nagalanduniversity.ac.in"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="text-xs text-slate-300 block mb-1">Photo URL (Optional)</label>
                  <input
                    type="url"
                    value={newFaculty.photoUrl}
                    onChange={(e) => setNewFaculty(prev => ({ ...prev, photoUrl: e.target.value }))}
                    placeholder="https://..."
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
                  />
                </div>
              </div>

              <div className="pt-2 text-right">
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold cursor-pointer"
                >
                  Add Faculty
                </button>
              </div>
            </form>
          )}

          {/* Faculty List */}
          <div className="space-y-3">
            {facultyList.map((f) => (
              <div
                key={f.id}
                className="p-4 rounded-2xl bg-slate-900/40 border border-white/[0.08] flex items-center justify-between gap-4"
              >
                <div>
                  <h4 className="text-sm font-bold text-white">{f.name}</h4>
                  <p className="text-xs text-emerald-400">{f.designation} • {f.department}</p>
                  <p className="text-xs text-slate-400">{f.email}</p>
                </div>

                <button
                  onClick={() => {
                    if (window.confirm(`Delete ${f.name}?`)) {
                      deleteFaculty(f.id);
                      showNotification(`Removed ${f.name}`);
                    }
                  }}
                  className="p-2 rounded-lg bg-white/[0.04] hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 6: GRIEVANCE LOGS */}
      {activeTab === 'grievances' && (
        <div className="space-y-5">
          <div>
            <h3 className="text-lg font-bold text-white">Private Grievance Submissions</h3>
            <p className="text-xs text-slate-400">
              Encrypted submissions received via the public Grievances Form. Not exposed publicly.
            </p>
          </div>

          {grievances.length === 0 ? (
            <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/[0.06] text-center text-slate-400 text-xs">
              No grievances have been lodged.
            </div>
          ) : (
            <div className="space-y-4">
              {grievances.map((gr) => (
                <div
                  key={gr.id}
                  className="p-5 rounded-2xl bg-slate-900/50 border border-white/[0.08] space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/[0.06] pb-3">
                    <div>
                      <span className="font-mono text-xs font-bold text-emerald-400">
                        {gr.referenceId}
                      </span>
                      <span className="text-xs text-slate-400 ml-2">
                        {new Date(gr.submittedAt).toLocaleString()}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[11px] text-slate-400">Status:</span>
                      <select
                        value={gr.status}
                        onChange={(e) => {
                          updateGrievanceStatus(gr.id, e.target.value as any);
                          showNotification(`Updated status for ${gr.referenceId} to ${e.target.value}`);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-black/60 border border-white/20 text-xs text-slate-200 focus:outline-none"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Under Review">Under Review</option>
                        <option value="Resolved">Resolved</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                    <p><strong>Complainant:</strong> {gr.name}</p>
                    <p><strong>Email:</strong> {gr.email}</p>
                    <p><strong>Contact:</strong> {gr.contact}</p>
                    <p><strong>Category:</strong> {gr.category}</p>
                  </div>

                  <div className="pt-1">
                    <h5 className="text-xs font-bold text-white">Subject: {gr.subject}</h5>
                    <p className="text-xs text-slate-300 mt-1 p-3 rounded-xl bg-black/30 border border-white/[0.04]">
                      {gr.message}
                    </p>
                  </div>

                  {gr.attachmentName && (
                    <p className="text-[11px] text-emerald-400">
                      Attachment: {gr.attachmentName}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 7: PAYMENT PORTAL CONFIG */}
      {activeTab === 'payment' && (
        <div className="p-6 rounded-2xl bg-slate-900/40 border border-white/[0.08] space-y-5">
          <h3 className="text-base font-bold text-white">Payment Portal Gateway Configuration</h3>
          <p className="text-xs text-slate-400">
            Configure the official university collection URL (e.g. SBI Collect / Nagaland University gateway).
          </p>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">
              Gateway Redirection URL
            </label>
            <input
              type="url"
              value={paymentPortal.portalUrl}
              onChange={(e) => updatePaymentPortal({ portalUrl: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">
              Bank / Gateway Name
            </label>
            <input
              type="text"
              value={paymentPortal.bankName}
              onChange={(e) => updatePaymentPortal({ bankName: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">
              Payment Instructions & Description
            </label>
            <textarea
              rows={3}
              value={paymentPortal.description}
              onChange={(e) => updatePaymentPortal({ description: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
            ></textarea>
          </div>

          <div className="pt-2">
            <button
              onClick={() => showNotification('Payment portal configuration updated.')}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-colors"
            >
              Save Gateway Configuration
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
