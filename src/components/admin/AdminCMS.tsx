import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { FacultyMember, Department, SiteConfig } from '../../types';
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
  Unlock,
  Phone,
  Mail,
  Building2,
  Edit2,
  ToggleLeft,
  ToggleRight,
  Eye
} from 'lucide-react';

const FacultyRowItem: React.FC<{
  faculty: FacultyMember;
  departments: Department[];
  onUpdate: (id: string, updates: Partial<FacultyMember>) => void;
  onDelete: (id: string) => void;
  showNotification: (msg: string) => void;
}> = ({ faculty, departments, onUpdate, onDelete, showNotification }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: faculty.name,
    designation: faculty.designation,
    department: faculty.department,
    email: faculty.email,
    contact: faculty.contact || '',
    specialisation: faculty.specialisation,
    photoUrl: faculty.photoUrl || '',
    category: faculty.category || 'Core Science'
  });

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        if (uploadEvent.target?.result) {
          const photoDataUrl = uploadEvent.target.result as string;
          setFormData(prev => ({ ...prev, photoUrl: photoDataUrl }));
          onUpdate(faculty.id, { photoUrl: photoDataUrl });
          showNotification(`Photo updated for ${faculty.name}`);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate(faculty.id, formData);
    setIsEditing(false);
    showNotification(`Saved changes for ${formData.name}`);
  };

  if (isEditing) {
    return (
      <form onSubmit={handleSave} className="p-5 rounded-2xl bg-slate-900/90 border border-blue-500/40 space-y-4 shadow-xl">
        <div className="flex items-center justify-between pb-2 border-b border-white/10">
          <h4 className="text-sm font-bold text-white flex items-center gap-2">
            <Edit2 className="w-4 h-4 text-blue-400" />
            Editing: {faculty.name}
          </h4>
          <button
            type="button"
            onClick={() => setIsEditing(false)}
            className="text-xs text-slate-400 hover:text-white px-2 py-1 rounded bg-white/5"
          >
            Cancel
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-[11px] font-semibold text-slate-300 block mb-1">Full Name *</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
              className="w-full px-3 py-2 rounded-xl bg-black/50 border border-white/10 text-xs text-white"
            />
          </div>

          <div>
            <label className="text-[11px] font-semibold text-slate-300 block mb-1">Designation</label>
            <input
              type="text"
              value={formData.designation}
              onChange={e => setFormData(prev => ({ ...prev, designation: e.target.value }))}
              className="w-full px-3 py-2 rounded-xl bg-black/50 border border-white/10 text-xs text-white"
            />
          </div>

          <div>
            <label className="text-[11px] font-semibold text-slate-300 block mb-1">Department *</label>
            <select
              value={formData.department}
              onChange={e => setFormData(prev => ({ ...prev, department: e.target.value }))}
              className="w-full px-3 py-2 rounded-xl bg-black/50 border border-white/10 text-xs text-white mb-1.5"
            >
              <option value="Department of Botany">Department of Botany</option>
              <option value="Department of Chemistry">Department of Chemistry</option>
              <option value="Department of Mathematics">Department of Mathematics</option>
              <option value="Department of Physics">Department of Physics</option>
              <option value="Department of Zoology">Department of Zoology</option>
              <option value="Other">Other / Interdisciplinary</option>
            </select>
            {formData.department === 'Other' && (
              <input
                type="text"
                placeholder="Enter custom department name"
                onChange={e => setFormData(prev => ({ ...prev, department: e.target.value }))}
                className="w-full px-3 py-1.5 rounded-xl bg-black/50 border border-white/10 text-xs text-white"
              />
            )}
          </div>

          <div>
            <label className="text-[11px] font-semibold text-slate-300 block mb-1">Specialisation</label>
            <input
              type="text"
              value={formData.specialisation}
              onChange={e => setFormData(prev => ({ ...prev, specialisation: e.target.value }))}
              className="w-full px-3 py-2 rounded-xl bg-black/50 border border-white/10 text-xs text-white"
            />
          </div>

          <div>
            <label className="text-[11px] font-semibold text-slate-300 block mb-1">Email Address</label>
            <input
              type="email"
              value={formData.email}
              onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
              className="w-full px-3 py-2 rounded-xl bg-black/50 border border-white/10 text-xs text-white"
            />
          </div>

          <div>
            <label className="text-[11px] font-semibold text-slate-300 block mb-1">Mobile Number / Contact</label>
            <input
              type="text"
              placeholder="+91 ..."
              value={formData.contact}
              onChange={e => setFormData(prev => ({ ...prev, contact: e.target.value }))}
              className="w-full px-3 py-2 rounded-xl bg-black/50 border border-white/10 text-xs text-white"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="text-[11px] font-semibold text-slate-300 block mb-1">Photo (Upload File or Enter URL)</label>
            <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
              {formData.photoUrl ? (
                <img src={formData.photoUrl} alt="" className="w-12 h-12 rounded-xl object-cover border border-white/20" />
              ) : (
                <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-400">
                  {formData.name.charAt(0)}
                </div>
              )}
              <input
                type="text"
                placeholder="Paste photo URL (https://...)"
                value={formData.photoUrl}
                onChange={e => setFormData(prev => ({ ...prev, photoUrl: e.target.value }))}
                className="flex-1 px-3 py-2 rounded-xl bg-black/50 border border-white/10 text-xs text-white"
              />
              <label className="px-3.5 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] border border-white/10 text-xs font-semibold text-slate-200 cursor-pointer whitespace-nowrap flex items-center gap-1.5">
                <Upload className="w-3.5 h-3.5 text-blue-400" />
                <span>Upload Device Photo</span>
                <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
              </label>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 pt-2 border-t border-white/10">
          <button
            type="button"
            onClick={() => setIsEditing(false)}
            className="px-4 py-2 rounded-xl text-xs text-slate-300 hover:text-white bg-white/5"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 shadow-md flex items-center gap-1.5"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Faculty Changes</span>
          </button>
        </div>
      </form>
    );
  }

  return (
    <div className="p-4 rounded-2xl bg-slate-900/40 border border-white/[0.08] hover:border-white/[0.14] transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div className="flex items-center gap-3.5">
        {faculty.photoUrl ? (
          <img src={faculty.photoUrl} alt="" className="w-12 h-12 rounded-xl object-cover border border-white/10 flex-shrink-0" />
        ) : (
          <div className="w-12 h-12 rounded-xl bg-slate-800 border border-white/10 flex items-center justify-center text-sm font-bold text-slate-300 flex-shrink-0">
            {faculty.name.replace('Dr. ', '').charAt(0)}
          </div>
        )}
        <div>
          <div className="flex items-center gap-2">
            <h4 className="text-sm font-bold text-white">{faculty.name}</h4>
            <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-blue-500/10 text-blue-300 border border-blue-500/20">
              {faculty.designation}
            </span>
          </div>
          <p className="text-xs text-emerald-400 mt-0.5">{faculty.department}</p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-400 mt-1">
            {faculty.email && <span>{faculty.email}</span>}
            {faculty.contact && <span>• Tel: {faculty.contact}</span>}
            {faculty.specialisation && <span>• {faculty.specialisation}</span>}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 self-end sm:self-center">
        <button
          onClick={() => setIsEditing(true)}
          className="px-3 py-1.5 rounded-lg bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/30 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <Edit2 className="w-3.5 h-3.5" />
          <span>Edit</span>
        </button>
        <button
          onClick={() => {
            if (window.confirm(`Delete ${faculty.name} from faculty directory?`)) {
              onDelete(faculty.id);
              showNotification(`Removed ${faculty.name}`);
            }
          }}
          className="p-1.5 rounded-lg bg-white/[0.04] hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 transition-colors cursor-pointer"
          title="Delete Faculty"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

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
    departments,
    addDepartment,
    updateDepartment,
    deleteDepartment,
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
    'images' | 'faculty' | 'coordinator' | 'departments' | 'sections' | 'news' | 'homepage' | 'grievances' | 'payment' | 'library'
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
    designation: 'Assistant Professor',
    department: 'Department of Botany',
    specialisation: '',
    email: '',
    contact: '',
    photoUrl: '',
    category: 'Core Science' as const
  });
  const [isAddingFaculty, setIsAddingFaculty] = useState(false);

  // New Department item state
  const [newDept, setNewDept] = useState({
    code: '',
    name: '',
    overview: '',
    disciplines: ''
  });
  const [isAddingDept, setIsAddingDept] = useState(false);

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

  const handleCoordinatorPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        if (uploadEvent.target?.result) {
          updateCoordinator({ photoUrl: uploadEvent.target.result as string });
          showNotification('Coordinator photo updated successfully.');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleNewFacultyPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        if (uploadEvent.target?.result) {
          setNewFaculty(prev => ({ ...prev, photoUrl: uploadEvent.target.result as string }));
          showNotification('New faculty photo loaded.');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClearImage = (id: string) => {
    updateSliderImage(id, { imageUrl: '' });
    showNotification(`Reverted to clean numbered placeholder for ${sliderImages.find(i => i.id === id)?.slotNumber}.`);
  };

  const toggleSection = (key: keyof NonNullable<SiteConfig['sections']>) => {
    const currentSections = siteConfig.sections || {
      showHeroIntro: true,
      showSlider: true,
      showQuickAccess: true,
      showLatestNews: true,
    };
    updateSiteConfig({
      sections: {
        ...currentSections,
        [key]: currentSections[key] === false ? true : false
      }
    });
    showNotification(`Section visibility updated.`);
  };

  const handleAddDeptSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDept.name || !newDept.code) return;
    addDepartment({
      code: newDept.code,
      name: newDept.name,
      overview: newDept.overview,
      disciplines: newDept.disciplines.split(',').map(d => d.trim()).filter(Boolean)
    });
    setNewDept({ code: '', name: '', overview: '', disciplines: '' });
    setIsAddingDept(false);
    showNotification(`Added ${newDept.name} to departments.`);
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
    addFaculty({
      name: newFaculty.name,
      designation: newFaculty.designation,
      department: newFaculty.department,
      specialisation: newFaculty.specialisation,
      email: newFaculty.email,
      contact: newFaculty.contact,
      photoUrl: newFaculty.photoUrl,
      category: newFaculty.category
    });
    setNewFaculty({
      name: '',
      designation: 'Assistant Professor',
      department: 'Department of Botany',
      specialisation: '',
      email: '',
      contact: '',
      photoUrl: '',
      category: 'Core Science'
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
          onClick={() => setActiveTab('departments')}
          className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
            activeTab === 'departments'
              ? 'bg-blue-600/30 text-blue-200 border border-blue-500/40 shadow-sm'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Building2 className="w-3.5 h-3.5 text-blue-400" />
          <span>5 Departments ({departments.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('sections')}
          className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
            activeTab === 'sections'
              ? 'bg-blue-600/30 text-blue-200 border border-blue-500/40 shadow-sm'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Layers className="w-3.5 h-3.5 text-blue-400" />
          <span>Page Sections</span>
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
          <span>Homepage & Syllabus URL</span>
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
              NEP FYUGP Syllabus Portal URL (Target of "Syllabus" links)
            </label>
            <input
              type="url"
              placeholder="https://nagalanduniversity.ac.in/links/page/dynp-nep-fyugp-syllabus"
              value={siteConfig.syllabusUrl || 'https://nagalanduniversity.ac.in/links/page/dynp-nep-fyugp-syllabus'}
              onChange={(e) => updateSiteConfig({ syllabusUrl: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
            />
            <p className="text-[11px] text-slate-400 mt-1">
              All syllabus navigation and buttons across the website redirect directly to this official Nagaland University syllabus portal.
            </p>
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
              onClick={() => showNotification('Homepage text and links configuration updated.')}
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-colors cursor-pointer"
            >
              Save Homepage Changes
            </button>
          </div>
        </div>
      )}

      {/* TAB: COORDINATOR */}
      {activeTab === 'coordinator' && (
        <div className="p-6 rounded-2xl bg-slate-900/40 border border-white/[0.08] space-y-5">
          <div className="flex items-center justify-between pb-2 border-b border-white/10">
            <div>
              <h3 className="text-base font-bold text-white">Coordinator / Centre In-Charge Profile</h3>
              <p className="text-xs text-slate-400">
                Update leadership details, designation, contact info, and coordinator photograph.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Full Name</label>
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
            <label className="text-xs font-semibold text-slate-300 block mb-1">Department / Discipline</label>
            <input
              type="text"
              value={coordinator.department || 'Multidisciplinary Research Centre'}
              onChange={(e) => updateCoordinator({ department: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Short Introduction / Message</label>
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
              <label className="text-xs font-semibold text-slate-300 block mb-1">Official Phone / Mobile Number</label>
              <input
                type="text"
                value={coordinator.contact || ''}
                placeholder="+91 ..."
                onChange={(e) => updateCoordinator({ contact: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Coordinator Photograph</label>
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              {coordinator.photoUrl ? (
                <img src={coordinator.photoUrl} alt="" className="w-16 h-16 rounded-2xl object-cover border border-white/20 shadow-md" />
              ) : (
                <div className="w-16 h-16 rounded-2xl bg-slate-800 border border-white/10 flex items-center justify-center text-lg font-bold text-slate-300 shadow-md">
                  {coordinator.name.charAt(0)}
                </div>
              )}
              <div className="flex-1 space-y-2 w-full">
                <input
                  type="url"
                  placeholder="Paste photo URL or leave empty"
                  value={coordinator.photoUrl || ''}
                  onChange={(e) => updateCoordinator({ photoUrl: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
                />
                <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] border border-white/10 text-xs font-semibold text-slate-200 cursor-pointer transition-colors">
                  <Upload className="w-3.5 h-3.5 text-blue-400" />
                  <span>Upload Coordinator Photo From Device</span>
                  <input type="file" accept="image/*" className="hidden" onChange={handleCoordinatorPhotoUpload} />
                </label>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={() => showNotification('Coordinator information saved.')}
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-colors cursor-pointer"
            >
              Save Coordinator Information
            </button>
          </div>
        </div>
      )}

      {/* TAB: FACULTY DIRECTORY */}
      {activeTab === 'faculty' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-white">Faculty Directory Management</h3>
              <p className="text-xs text-slate-400">
                Full editability for all faculty: change name, designation, department, email, mobile number, photo URL or upload new photo.
              </p>
            </div>

            <button
              onClick={() => setIsAddingFaculty(!isAddingFaculty)}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{isAddingFaculty ? 'Cancel' : 'Add New Faculty'}</span>
            </button>
          </div>

          {/* Add Faculty Form */}
          {isAddingFaculty && (
            <form
              onSubmit={handleAddFacultySubmit}
              className="p-6 rounded-2xl bg-slate-900/80 border border-blue-500/40 space-y-4 shadow-xl animate-in fade-in"
            >
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <Plus className="w-4 h-4 text-blue-400" />
                Add New Faculty Member
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-300 block mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={newFaculty.name}
                    onChange={(e) => setNewFaculty(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="e.g. Dr. Jane Doe"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="text-xs text-slate-300 block mb-1">Designation *</label>
                  <input
                    type="text"
                    required
                    value={newFaculty.designation}
                    onChange={(e) => setNewFaculty(prev => ({ ...prev, designation: e.target.value }))}
                    placeholder="e.g. Assistant Professor"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-300 block mb-1">Department *</label>
                  <select
                    value={newFaculty.department}
                    onChange={(e) => setNewFaculty(prev => ({ ...prev, department: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
                  >
                    <option value="Department of Botany">Department of Botany</option>
                    <option value="Department of Chemistry">Department of Chemistry</option>
                    <option value="Department of Mathematics">Department of Mathematics</option>
                    <option value="Department of Physics">Department of Physics</option>
                    <option value="Department of Zoology">Department of Zoology</option>
                    <option value="Other">Other / Interdisciplinary</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-slate-300 block mb-1">Specialisation</label>
                  <input
                    type="text"
                    value={newFaculty.specialisation}
                    onChange={(e) => setNewFaculty(prev => ({ ...prev, specialisation: e.target.value }))}
                    placeholder="e.g. Plant Genetics / Physical Chemistry"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-300 block mb-1">Official Email Address</label>
                  <input
                    type="email"
                    value={newFaculty.email}
                    onChange={(e) => setNewFaculty(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="faculty@nagalanduniversity.ac.in"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="text-xs text-slate-300 block mb-1">Mobile Number / Contact</label>
                  <input
                    type="text"
                    value={newFaculty.contact}
                    onChange={(e) => setNewFaculty(prev => ({ ...prev, contact: e.target.value }))}
                    placeholder="+91 ..."
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-300 block mb-1">Faculty Photo</label>
                <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                  {newFaculty.photoUrl && (
                    <img src={newFaculty.photoUrl} alt="" className="w-10 h-10 rounded-xl object-cover border border-white/20" />
                  )}
                  <input
                    type="url"
                    value={newFaculty.photoUrl}
                    onChange={(e) => setNewFaculty(prev => ({ ...prev, photoUrl: e.target.value }))}
                    placeholder="Paste photo URL (https://...)"
                    className="flex-1 px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
                  />
                  <label className="px-3.5 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] border border-white/10 text-xs font-semibold text-slate-200 cursor-pointer whitespace-nowrap flex items-center gap-1.5">
                    <Upload className="w-3.5 h-3.5 text-blue-400" />
                    <span>Upload Device Photo</span>
                    <input type="file" accept="image/*" className="hidden" onChange={handleNewFacultyPhotoUpload} />
                  </label>
                </div>
              </div>

              <div className="pt-2 text-right">
                <button
                  type="submit"
                  className="px-6 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold cursor-pointer shadow-md"
                >
                  Save & Add Faculty Member
                </button>
              </div>
            </form>
          )}

          {/* Editable Faculty List */}
          <div className="space-y-3">
            {facultyList.map((f) => (
              <FacultyRowItem
                key={f.id}
                faculty={f}
                departments={departments}
                onUpdate={updateFaculty}
                onDelete={deleteFaculty}
                showNotification={showNotification}
              />
            ))}
          </div>
        </div>
      )}

      {/* TAB: 5 DEPARTMENTS */}
      {activeTab === 'departments' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-white">5 Core Academic Departments</h3>
              <p className="text-xs text-slate-400">
                Organisational structure: Botany, Chemistry, Mathematics, Physics, and Zoology. Edit overviews, codes, disciplines, or add new disciplines.
              </p>
            </div>

            <button
              onClick={() => setIsAddingDept(!isAddingDept)}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{isAddingDept ? 'Cancel' : 'Add Department'}</span>
            </button>
          </div>

          {/* Add Department Form */}
          {isAddingDept && (
            <form
              onSubmit={handleAddDeptSubmit}
              className="p-6 rounded-2xl bg-slate-900/80 border border-blue-500/40 space-y-4 shadow-xl animate-in fade-in"
            >
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <Building2 className="w-4 h-4 text-blue-400" />
                Add New Department / Unit
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-300 block mb-1">Department Code *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. MDRC-BIO"
                    value={newDept.code}
                    onChange={e => setNewDept(prev => ({ ...prev, code: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="text-xs text-slate-300 block mb-1">Department Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Department of Biotechnology"
                    value={newDept.name}
                    onChange={e => setNewDept(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-300 block mb-1">Overview / Description</label>
                <textarea
                  rows={2}
                  placeholder="Overview of research and academic focus..."
                  value={newDept.overview}
                  onChange={e => setNewDept(prev => ({ ...prev, overview: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
                ></textarea>
              </div>

              <div>
                <label className="text-xs text-slate-300 block mb-1">Disciplines (comma separated)</label>
                <input
                  type="text"
                  placeholder="e.g. Plant Physiology, Molecular Genetics, Taxonomy"
                  value={newDept.disciplines}
                  onChange={e => setNewDept(prev => ({ ...prev, disciplines: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
                />
              </div>

              <div className="pt-2 text-right">
                <button
                  type="submit"
                  className="px-6 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold cursor-pointer"
                >
                  Save New Department
                </button>
              </div>
            </form>
          )}

          {/* Department List */}
          <div className="space-y-4">
            {departments.map((dept) => (
              <div
                key={dept.id}
                className="p-5 rounded-2xl bg-slate-900/40 border border-white/[0.08] hover:border-white/[0.14] transition-all space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/[0.06] pb-3">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-blue-600/20 text-blue-300 border border-blue-500/30">
                      {dept.code}
                    </span>
                    <h4 className="text-sm font-bold text-white">{dept.name}</h4>
                  </div>
                  <button
                    onClick={() => {
                      if (window.confirm(`Delete department: ${dept.name}?`)) {
                        deleteDepartment(dept.id);
                        showNotification(`Removed ${dept.name}`);
                      }
                    }}
                    className="p-1.5 rounded-lg bg-white/[0.04] hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 transition-colors self-end sm:self-auto cursor-pointer"
                    title="Delete Department"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-semibold text-slate-400 block mb-1">Department Name</label>
                    <input
                      type="text"
                      value={dept.name}
                      onChange={e => updateDepartment(dept.id, { name: e.target.value })}
                      className="w-full px-3 py-1.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-slate-400 block mb-1">Code</label>
                    <input
                      type="text"
                      value={dept.code}
                      onChange={e => updateDepartment(dept.id, { code: e.target.value })}
                      className="w-full px-3 py-1.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-slate-400 block mb-1">Academic Overview</label>
                  <textarea
                    rows={2}
                    value={dept.overview}
                    onChange={e => updateDepartment(dept.id, { overview: e.target.value })}
                    className="w-full px-3 py-1.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
                  ></textarea>
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-slate-400 block mb-1">Disciplines (comma separated)</label>
                  <input
                    type="text"
                    value={dept.disciplines ? dept.disciplines.join(', ') : ''}
                    onChange={e => updateDepartment(dept.id, { disciplines: e.target.value.split(',').map(d => d.trim()).filter(Boolean) })}
                    className="w-full px-3 py-1.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white"
                  />
                </div>

                <div className="text-right pt-1">
                  <button
                    onClick={() => showNotification(`Saved changes for ${dept.name}`)}
                    className="px-4 py-1.5 rounded-lg bg-blue-600/30 hover:bg-blue-600/50 text-blue-200 border border-blue-500/30 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Save {dept.code}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB: PAGE SECTIONS */}
      {activeTab === 'sections' && (
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-bold text-white">Homepage Sections Configuration</h3>
            <p className="text-xs text-slate-400">
              Add or remove sections dynamically from the homepage. Toggling a section immediately shows or hides it from public visitors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Section 1-3: Hero Intro */}
            <div className="p-5 rounded-2xl bg-slate-900/50 border border-white/[0.08] space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white">Section 1, 2, 3: Hero & About MDRC</h4>
                  <p className="text-xs text-slate-400">Institutional introduction, university genesis, and center overview</p>
                </div>
                <button
                  onClick={() => toggleSection('showHeroIntro')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    siteConfig.sections?.showHeroIntro !== false
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                  }`}
                >
                  {siteConfig.sections?.showHeroIntro !== false ? (
                    <>
                      <ToggleRight className="w-4 h-4 text-emerald-400" />
                      <span>Visible</span>
                    </>
                  ) : (
                    <>
                      <ToggleLeft className="w-4 h-4 text-rose-400" />
                      <span>Hidden</span>
                    </>
                  )}
                </button>
              </div>
              <p className="text-[11px] text-slate-500">
                Controls the opening greeting, identity banner, and about text block.
              </p>
            </div>

            {/* Section 4: Image Slider */}
            <div className="p-5 rounded-2xl bg-slate-900/50 border border-white/[0.08] space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white">Section 4: Image Slider</h4>
                  <p className="text-xs text-slate-400">5-slot carousel (IMG 01 to IMG 05) with autoplay and indicators</p>
                </div>
                <button
                  onClick={() => toggleSection('showSlider')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    siteConfig.sections?.showSlider !== false
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                  }`}
                >
                  {siteConfig.sections?.showSlider !== false ? (
                    <>
                      <ToggleRight className="w-4 h-4 text-emerald-400" />
                      <span>Visible</span>
                    </>
                  ) : (
                    <>
                      <ToggleLeft className="w-4 h-4 text-rose-400" />
                      <span>Hidden</span>
                    </>
                  )}
                </button>
              </div>
              <p className="text-[11px] text-slate-500">
                Controls the large photographic gallery slider. Can be hidden if minimal layout is desired.
              </p>
            </div>

            {/* Section 5: Quick Access */}
            <div className="p-5 rounded-2xl bg-slate-900/50 border border-white/[0.08] space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white">Section 5: Quick Access Modules</h4>
                  <p className="text-xs text-slate-400">Core service tiles (Admission, Grievances, Payment, Library, etc.)</p>
                </div>
                <button
                  onClick={() => toggleSection('showQuickAccess')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    siteConfig.sections?.showQuickAccess !== false
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                  }`}
                >
                  {siteConfig.sections?.showQuickAccess !== false ? (
                    <>
                      <ToggleRight className="w-4 h-4 text-emerald-400" />
                      <span>Visible</span>
                    </>
                  ) : (
                    <>
                      <ToggleLeft className="w-4 h-4 text-rose-400" />
                      <span>Hidden</span>
                    </>
                  )}
                </button>
              </div>
              <p className="text-[11px] text-slate-500">
                Controls the quick navigation grid linking directly into academic functions.
              </p>
            </div>

            {/* Section 6: Latest News */}
            <div className="p-5 rounded-2xl bg-slate-900/50 border border-white/[0.08] space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white">Section 6: Latest News & Notices</h4>
                  <p className="text-xs text-slate-400">Chronological notices and official university announcements</p>
                </div>
                <button
                  onClick={() => toggleSection('showLatestNews')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    siteConfig.sections?.showLatestNews !== false
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                  }`}
                >
                  {siteConfig.sections?.showLatestNews !== false ? (
                    <>
                      <ToggleRight className="w-4 h-4 text-emerald-400" />
                      <span>Visible</span>
                    </>
                  ) : (
                    <>
                      <ToggleLeft className="w-4 h-4 text-rose-400" />
                      <span>Hidden</span>
                    </>
                  )}
                </button>
              </div>
              <p className="text-[11px] text-slate-500">
                Controls the serialized news bulletin board on the lower homepage.
              </p>
            </div>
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
