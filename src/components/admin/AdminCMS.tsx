import React, { useState, useEffect } from 'react';
import { useData } from '../../context/DataContext';
import {
  ArrowLeft,
  FileText,
  FolderOpen,
  Image as ImageIcon,
  Sliders,
  Calendar,
  Users,
  Building2,
  BookOpen,
  GraduationCap,
  Download,
  Phone,
  Settings,
  AlertCircle,
  RefreshCw,
  Check,
  ExternalLink,
  ShieldCheck,
  Eye,
  EyeOff,
  LogOut,
  Lock,
  UserCheck,
  Compass,
  ListTree,
  Globe
} from 'lucide-react';

import { NewsNoticeManager } from './NewsNoticeManager';
import { MediaManager } from './MediaManager';
import { SliderImagesManager } from './SliderImagesManager';
import { EventsManager } from './EventsManager';
import { FacultyCoordinatorManager } from './FacultyCoordinatorManager';
import { DepartmentsManager } from './DepartmentsManager';
import { AcademicsManager } from './AcademicsManager';
import { AdmissionsResearchManager } from './AdmissionsResearchManager';
import { DownloadsGalleryManager } from './DownloadsGalleryManager';
import { ContactsManager } from './ContactsManager';
import { GeneralSettingsManager } from './GeneralSettingsManager';
import { GrievancesManager } from './GrievancesManager';
import { NavigationCategoriesManager } from './NavigationCategoriesManager';
import { StudentsManager } from './StudentsManager';
import { SitemapManager } from './SitemapManager';

export const AdminCMS: React.FC = () => {
  const {
    newsItems,
    mediaItems,
    sliderImages,
    events,
    facultyList,
    departments,
    syllabusDocs,
    admissions,
    researchProjects,
    downloads,
    galleryItems,
    grievances,
    siteConfig,
    navCategories = [],
    studentRepresentatives = [],
    studentInfoList = [],
    resetAllToDefault,
    setActiveView,
    isFirebaseConnected,
    syncStatus
  } = useData();

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('isAdminLoggedIn') === 'true';
  });

  const [loginUser, setLoginUser] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loginError, setLoginError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  type AdminTab =
    | 'news'
    | 'sitemap'
    | 'navigation'
    | 'students'
    | 'media'
    | 'slider'
    | 'events'
    | 'faculty'
    | 'departments'
    | 'academics'
    | 'admissions'
    | 'downloads'
    | 'contacts'
    | 'general'
    | 'grievances';

  const [activeTab, setActiveTab] = useState<AdminTab>('news');
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    const checkAuth = () => {
      setIsAuthenticated(sessionStorage.getItem('isAdminLoggedIn') === 'true');
    };
    window.addEventListener('storage', checkAuth);
    return () => window.removeEventListener('storage', checkAuth);
  }, []);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const user = loginUser.trim();
    const pass = loginPass.trim();

    if (user === 'admin1' && pass === 'admin2711') {
      sessionStorage.setItem('isAdminLoggedIn', 'true');
      window.dispatchEvent(new Event('adminAuthChange'));
      setIsAuthenticated(true);
      setLoginError('');
      showNotification('Signed in successfully as Administrator.');
    } else {
      setLoginError('Invalid username or password. Please check your credentials.');
      setLoginPass('');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('isAdminLoggedIn');
    window.dispatchEvent(new Event('adminAuthChange'));
    setIsAuthenticated(false);
    setLoginUser('');
    setLoginPass('');
    setActiveView('home');
  };

  const showNotification = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 3500);
  };

  // If NOT authenticated, render the dedicated Admin Login Portal
  if (!isAuthenticated) {
    return (
      <div className="min-h-[85vh] flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md bg-slate-900/90 border border-white/[0.1] rounded-3xl p-8 backdrop-blur-2xl shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-wider">
              <Lock className="w-3.5 h-3.5" />
              <span>Administrative Access</span>
            </div>
            <h1 className="text-2xl font-black text-white tracking-tight">
              MDRC Admin Portal
            </h1>
            <p className="text-xs text-slate-400 leading-relaxed">
              Sign in to manage news, circulars, faculty, departments, and public content.
            </p>
          </div>

          {loginError && (
            <div className="p-3 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2 animate-in fade-in">
              <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-400" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                Admin Username
              </label>
              <input
                type="text"
                required
                autoFocus
                placeholder="Enter username"
                value={loginUser}
                onChange={(e) => setLoginUser(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="Enter password"
                  value={loginPass}
                  onChange={(e) => setLoginPass(e.target.value)}
                  className="w-full px-4 py-2.5 pr-10 rounded-xl bg-black/40 border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-sm tracking-wide shadow-lg shadow-blue-600/30 transition-all cursor-pointer"
            >
              Sign In to Management Console
            </button>
          </form>

          <div className="pt-2 text-center">
            <button
              onClick={() => setActiveView('home')}
              className="text-xs text-slate-400 hover:text-white transition-colors inline-flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Public Website</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const navItems: { id: AdminTab; label: string; icon: React.FC<{ className?: string }>; count?: number }[] = [
    { id: 'news', label: 'News & Notices', icon: FileText, count: newsItems.length },
    { id: 'sitemap', label: 'SEO & Sitemap (lastmod)', icon: Globe },
    { id: 'navigation', label: 'Navigation & Categories', icon: Compass, count: navCategories.length },
    { id: 'students', label: 'Students (Reps & Directory)', icon: UserCheck, count: studentRepresentatives.length + studentInfoList.length },
    { id: 'media', label: 'Media Manager', icon: FolderOpen, count: mediaItems.length },
    { id: 'slider', label: 'Slider Images (IMG 01–05)', icon: Sliders, count: sliderImages.length },
    { id: 'events', label: 'Events & Seminars', icon: Calendar, count: events.length },
    { id: 'faculty', label: 'Faculty & Coordinator', icon: Users, count: facultyList.length },
    { id: 'departments', label: 'Departments', icon: Building2, count: departments.length },
    { id: 'academics', label: 'Syllabus & Calendar', icon: BookOpen, count: syllabusDocs.length },
    { id: 'admissions', label: 'Admissions & Research', icon: GraduationCap, count: admissions.length + researchProjects.length },
    { id: 'downloads', label: 'Downloads & Gallery', icon: Download, count: downloads.length + galleryItems.length },
    { id: 'contacts', label: 'Contacts & Address', icon: Phone, count: (siteConfig.contactsList?.length || 2) + (siteConfig.emailsList?.length || 2) },
    { id: 'general', label: 'General & Settings', icon: Settings },
    { id: 'grievances', label: 'Grievance Desk', icon: AlertCircle, count: grievances.filter(g => g.status !== 'resolved').length }
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-20">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-white/[0.08]">
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              setActiveView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Exit to Site</span>
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-blue-400 uppercase tracking-widest flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                Administrative Console
              </span>
              <span className={`px-2.5 py-0.5 rounded-full border text-[10px] font-bold inline-flex items-center gap-1 ${
                isFirebaseConnected 
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' 
                  : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full ${isFirebaseConnected ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
                <span>{syncStatus}</span>
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              MDRC Content Management System
            </h1>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={async () => {
              if (window.confirm('Reset all CMS customizations back to the initial factory default data?')) {
                try {
                  await resetAllToDefault();
                  showNotification('All sections reset to initial factory data.');
                } catch (err) {
                  console.error('Reset failed:', err);
                  showNotification('Failed to reset data in Firebase.');
                }
              }
            }}
            className="px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-rose-500/20 text-slate-400 hover:text-rose-300 border border-white/[0.06] text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer"
            title="Reset to factory data"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset to Defaults</span>
          </button>

          <button
            onClick={handleLogout}
            className="px-3.5 py-1.5 rounded-xl bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 hover:text-white border border-rose-500/30 text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer"
            title="Sign out of admin console"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Log Out</span>
          </button>
        </div>
      </div>

      {/* Floating Notification */}
      {feedback && (
        <div className="mb-6 p-3.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-medium flex items-center gap-2 animate-in fade-in">
          <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      {/* Primary Tab Navigation */}
      <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-white/[0.03] border border-white/[0.06] mb-8 overflow-x-auto scrollbar-thin">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer ${
                isActive
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                  : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
              <span>{item.label}</span>
              {item.count !== undefined && (
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                    isActive ? 'bg-white/20 text-white' : 'bg-white/[0.06] text-slate-400'
                  }`}
                >
                  {item.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Main Tab Panels */}
      <div>
        {activeTab === 'news' && (
          <NewsNoticeManager showNotification={showNotification} />
        )}

        {activeTab === 'sitemap' && (
          <SitemapManager />
        )}

        {activeTab === 'navigation' && (
          <NavigationCategoriesManager 
            showNotification={showNotification}
            onNavigateToStudents={() => setActiveTab('students')}
          />
        )}

        {activeTab === 'students' && (
          <StudentsManager showNotification={showNotification} />
        )}

        {activeTab === 'media' && (
          <MediaManager showNotification={showNotification} />
        )}

        {activeTab === 'slider' && (
          <SliderImagesManager showNotification={showNotification} />
        )}

        {activeTab === 'events' && (
          <EventsManager showNotification={showNotification} />
        )}

        {activeTab === 'faculty' && (
          <FacultyCoordinatorManager showNotification={showNotification} />
        )}

        {activeTab === 'departments' && (
          <DepartmentsManager showNotification={showNotification} />
        )}

        {activeTab === 'academics' && (
          <AcademicsManager showNotification={showNotification} />
        )}

        {activeTab === 'admissions' && (
          <AdmissionsResearchManager showNotification={showNotification} />
        )}

        {activeTab === 'downloads' && (
          <DownloadsGalleryManager showNotification={showNotification} />
        )}

        {activeTab === 'contacts' && (
          <ContactsManager showNotification={showNotification} />
        )}

        {activeTab === 'general' && (
          <GeneralSettingsManager showNotification={showNotification} />
        )}

        {activeTab === 'grievances' && (
          <GrievancesManager showNotification={showNotification} />
        )}
      </div>
    </div>
  );
};
