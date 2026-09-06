import React, { useState } from 'react';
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
  Settings,
  AlertCircle,
  RefreshCw,
  Check,
  ExternalLink,
  ShieldCheck,
  Eye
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
import { GeneralSettingsManager } from './GeneralSettingsManager';
import { GrievancesManager } from './GrievancesManager';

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
    resetAllToDefault,
    setActiveView
  } = useData();

  type AdminTab =
    | 'news'
    | 'media'
    | 'slider'
    | 'events'
    | 'faculty'
    | 'departments'
    | 'academics'
    | 'admissions'
    | 'downloads'
    | 'general'
    | 'grievances';

  const [activeTab, setActiveTab] = useState<AdminTab>('news');
  const [feedback, setFeedback] = useState<string | null>(null);

  const showNotification = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 3500);
  };

  const navItems: { id: AdminTab; label: string; icon: React.FC<{ className?: string }>; count?: number }[] = [
    { id: 'news', label: 'News & Notices', icon: FileText, count: newsItems.length },
    { id: 'media', label: 'Media Manager', icon: FolderOpen, count: mediaItems.length },
    { id: 'slider', label: 'Slider Images (IMG 01–05)', icon: Sliders, count: sliderImages.length },
    { id: 'events', label: 'Events & Seminars', icon: Calendar, count: events.length },
    { id: 'faculty', label: 'Faculty & Coordinator', icon: Users, count: facultyList.length },
    { id: 'departments', label: 'Departments', icon: Building2, count: departments.length },
    { id: 'academics', label: 'Syllabus & Calendar', icon: BookOpen, count: syllabusDocs.length },
    { id: 'admissions', label: 'Admissions & Research', icon: GraduationCap, count: admissions.length + researchProjects.length },
    { id: 'downloads', label: 'Downloads & Gallery', icon: Download, count: downloads.length + galleryItems.length },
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
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold">
                Live Synced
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
              if (window.confirm('Reset all CMS customizations back to the initial factory default data?')) {
                resetAllToDefault();
                showNotification('All sections reset to initial factory data.');
              }
            }}
            className="px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-rose-500/20 text-slate-400 hover:text-rose-300 border border-white/[0.06] text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer"
            title="Reset to factory data"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset to Defaults</span>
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
