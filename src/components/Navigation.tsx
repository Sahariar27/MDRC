import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { ActiveView } from '../types';
import { 
  Menu, 
  X, 
  ChevronRight, 
  ExternalLink, 
  ShieldCheck, 
  GraduationCap, 
  FlaskConical, 
  Users, 
  BookOpen, 
  FileText, 
  Calendar, 
  Phone, 
  SlidersHorizontal,
  CreditCard,
  Building2,
  FolderDown,
  Layers
} from 'lucide-react';

export const Navigation: React.FC = () => {
  const { isMenuOpen, setIsMenuOpen, activeView, setActiveView, setAcademicTab, paymentPortal, siteConfig } = useData();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  const syllabusUrl = siteConfig?.syllabusUrl || 'https://nagalanduniversity.ac.in/links/page/dynp-nep-fyugp-syllabus';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const handleNavClick = (view: ActiveView, tab?: string) => {
    setActiveView(view);
    if (tab) {
      setAcademicTab(tab);
    } else if (view === 'academics') {
      setAcademicTab('all');
    }
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navCategories = [
    {
      id: 'about',
      title: 'ABOUT MDRC',
      icon: <Building2 className="w-4 h-4 text-blue-400" />,
      items: [
        { label: 'About MDRC', action: () => handleNavClick('home') },
        { label: 'Vision & Mission', action: () => handleNavClick('academics', 'exit-options') },
        { label: 'Objectives', action: () => handleNavClick('academics', 'programmes') },
        { label: 'Centre Overview', action: () => handleNavClick('departments') },
        { label: 'About Coordinator', action: () => handleNavClick('coordinator') },
        { label: 'Organisational Structure', action: () => handleNavClick('departments') },
      ]
    },
    {
      id: 'academics',
      title: 'ACADEMICS',
      icon: <GraduationCap className="w-4 h-4 text-emerald-400" />,
      items: [
        { label: 'Undergraduate Programmes', action: () => handleNavClick('academics', 'programmes') },
        { label: 'B.Sc. (Honours)', action: () => handleNavClick('academics', 'bsc-honours') },
        { label: 'B.Sc. (Honours with Research)', action: () => handleNavClick('academics', 'bsc-research') },
        { label: 'Academic Structure & Exit Options', action: () => handleNavClick('academics', 'exit-options') },
        { label: 'Curriculum & Syllabi', action: () => handleNavClick('syllabus') },
        { label: 'Academic Overview', action: () => handleNavClick('academics', 'all') },
        { label: 'Official Syllabus Portal', action: () => window.open(syllabusUrl, '_blank', 'noopener,noreferrer') },
      ]
    },
    {
      id: 'research',
      title: 'RESEARCH',
      icon: <FlaskConical className="w-4 h-4 text-cyan-400" />,
      items: [
        { label: 'Research Overview', action: () => handleNavClick('research') },
        { label: 'Research Projects', action: () => handleNavClick('research') },
        { label: 'Publications', action: () => handleNavClick('research') },
        { label: 'Research Facilities', action: () => handleNavClick('research') },
        { label: 'Collaborations', action: () => handleNavClick('research') },
        { label: 'Innovation & Development', action: () => handleNavClick('research') },
      ]
    },
    {
      id: 'faculty',
      title: 'FACULTY & STAFF',
      icon: <Users className="w-4 h-4 text-indigo-400" />,
      items: [
        { label: 'Faculty Details', action: () => handleNavClick('faculty') },
        { label: 'Coordinator', action: () => handleNavClick('coordinator') },
      ]
    },
    {
      id: 'students',
      title: 'STUDENTS',
      icon: <BookOpen className="w-4 h-4 text-teal-400" />,
      items: [
        { label: 'Student Information', action: () => handleNavClick('academics') },
        { label: 'Academic Calendar', action: () => handleNavClick('academics') },
        { label: 'Syllabi', action: () => window.open(syllabusUrl, '_blank', 'noopener,noreferrer') },
        { label: 'Forms', action: () => handleNavClick('downloads') },
        { label: 'Notices', action: () => handleNavClick('home') },
        { label: 'Examination Information', action: () => handleNavClick('academics') },
      ]
    },
    {
      id: 'admissions',
      title: 'ADMISSIONS',
      icon: <Calendar className="w-4 h-4 text-blue-300" />,
      items: [
        { label: 'Programmes', action: () => handleNavClick('admissions') },
        { label: 'Eligibility', action: () => handleNavClick('admissions') },
        { label: 'Admission Process', action: () => handleNavClick('admissions') },
        { label: 'Important Dates', action: () => handleNavClick('admissions') },
        { label: 'Admission Notifications', action: () => handleNavClick('admissions') },
        { label: 'Fee Structure', action: () => handleNavClick('admissions') },
        { label: 'Required Documents', action: () => handleNavClick('admissions') },
        { label: 'Merit Lists', action: () => handleNavClick('admissions') },
        { label: 'FAQs', action: () => handleNavClick('admissions') },
      ]
    },
    {
      id: 'news',
      title: 'NEWS & EVENTS',
      icon: <FileText className="w-4 h-4 text-amber-400" />,
      items: [
        { label: 'Latest News', action: () => handleNavClick('home') },
        { label: 'Announcements', action: () => handleNavClick('home') },
        { label: 'Notices', action: () => handleNavClick('home') },
        { label: 'Events', action: () => handleNavClick('home') },
        { label: 'Workshops', action: () => handleNavClick('research') },
        { label: 'Seminars', action: () => handleNavClick('research') },
        { label: 'Training Programmes', action: () => handleNavClick('research') },
      ]
    },
    {
      id: 'gallery',
      title: 'GALLERY',
      icon: <Layers className="w-4 h-4 text-violet-400" />,
      items: [
        { label: 'Photo Gallery', action: () => handleNavClick('gallery') },
        { label: 'Video Gallery', action: () => handleNavClick('gallery') },
      ]
    },
    {
      id: 'downloads',
      title: 'DOWNLOADS',
      icon: <FolderDown className="w-4 h-4 text-emerald-300" />,
      items: [
        { label: 'Forms', action: () => handleNavClick('downloads') },
        { label: 'Prospectus', action: () => handleNavClick('downloads') },
        { label: 'Notifications', action: () => handleNavClick('home') },
        { label: 'Academic Documents', action: () => handleNavClick('downloads') },
        { label: 'Reports', action: () => handleNavClick('downloads') },
      ]
    },
    {
      id: 'contact',
      title: 'CONTACT',
      icon: <Phone className="w-4 h-4 text-rose-400" />,
      items: [
        { label: 'Contact MDRC', action: () => handleNavClick('contact') },
        { label: 'Location', action: () => handleNavClick('contact') },
        { label: 'Important Contacts', action: () => handleNavClick('contact') },
        { label: 'Feedback & Grievance', action: () => handleNavClick('grievances') },
      ]
    }
  ];

  return (
    <>
      {/* Sticky Top Navigation Bar */}
      <header 
        id="mdrc-top-navigation"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? 'bg-[#07090e]/85 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_4px_30px_rgba(0,0,0,0.6)] py-3' 
            : 'bg-transparent py-4 sm:py-5 border-b border-white/[0.03]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand / Logo */}
          <button 
            id="brand-logo-btn"
            onClick={() => handleNavClick('home')}
            className="flex items-center space-x-3 text-left group focus:outline-none focus:ring-2 focus:ring-blue-500/50 rounded-lg p-1"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white p-0.5 shadow-md shadow-black/40 ring-1 ring-white/20 group-hover:ring-blue-400/50 transition-all flex-shrink-0 overflow-hidden flex items-center justify-center">
              <img
                src="/assets/img/mdrc-logo.png"
                alt="Nagaland University MDRC Logo"
                className="w-full h-full object-contain rounded-full"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-bold tracking-tight text-white text-base sm:text-lg flex items-center gap-1.5">
                MDRC
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block animate-pulse"></span>
              </span>
              <span className="text-[11px] sm:text-xs text-slate-400 font-medium tracking-wide uppercase">
                Nagaland University
              </span>
            </div>
          </button>

          {/* Desktop Minimal Access Buttons */}
          <nav className="hidden lg:flex items-center space-x-1 sm:space-x-2">
            <button
              id="desktop-nav-home"
              onClick={() => handleNavClick('home')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium tracking-wide transition-all ${
                activeView === 'home' 
                  ? 'text-white bg-white/[0.08] border border-white/10 shadow-sm' 
                  : 'text-slate-300 hover:text-white hover:bg-white/[0.04]'
              }`}
            >
              Home
            </button>
            <button
              id="desktop-nav-coordinator"
              onClick={() => handleNavClick('coordinator')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium tracking-wide transition-all ${
                activeView === 'coordinator' 
                  ? 'text-white bg-white/[0.08] border border-white/10 shadow-sm' 
                  : 'text-slate-300 hover:text-white hover:bg-white/[0.04]'
              }`}
            >
              Coordinator
            </button>
            <button
              id="desktop-nav-faculty"
              onClick={() => handleNavClick('faculty')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium tracking-wide transition-all ${
                activeView === 'faculty' 
                  ? 'text-white bg-white/[0.08] border border-white/10 shadow-sm' 
                  : 'text-slate-300 hover:text-white hover:bg-white/[0.04]'
              }`}
            >
              Faculty
            </button>
            <button
              id="desktop-nav-grievance"
              onClick={() => handleNavClick('grievances')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium tracking-wide transition-all ${
                activeView === 'grievances' 
                  ? 'text-white bg-white/[0.08] border border-white/10 shadow-sm' 
                  : 'text-slate-300 hover:text-white hover:bg-white/[0.04]'
              }`}
            >
              Grievance
            </button>
            <button
              id="desktop-nav-payment"
              onClick={() => handleNavClick('payment-portal')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium tracking-wide transition-all flex items-center gap-1.5 ${
                activeView === 'payment-portal' 
                  ? 'text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 shadow-sm' 
                  : 'text-slate-300 hover:text-emerald-300 hover:bg-white/[0.04]'
              }`}
            >
              <CreditCard className="w-3.5 h-3.5 text-emerald-400" />
              Payment
            </button>
          </nav>

          {/* Right Action: 3-line Hamburger Menu Button */}
          <div className="flex items-center space-x-2">
            <button
              id="hamburger-menu-toggle-btn"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Close navigation menu" : "Open full navigation menu"}
              className="relative p-2.5 sm:px-3 sm:py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.09] active:bg-white/[0.12] border border-white/[0.1] text-slate-100 flex items-center gap-2 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-400/50 shadow-sm"
            >
              {isMenuOpen ? (
                <>
                  <X className="w-5 h-5 text-slate-200" />
                  <span className="hidden sm:inline text-xs font-medium tracking-wider uppercase text-slate-300">Close</span>
                </>
              ) : (
                <>
                  <div className="flex flex-col justify-center items-center w-5 h-5 space-y-1">
                    <span className="block w-5 h-0.5 bg-slate-200 rounded-full transition-transform"></span>
                    <span className="block w-4 h-0.5 bg-slate-200 rounded-full transition-transform ml-auto"></span>
                    <span className="block w-5 h-0.5 bg-slate-200 rounded-full transition-transform"></span>
                  </div>
                  <span className="hidden sm:inline text-xs font-semibold tracking-wider uppercase text-slate-300">Menu</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Glass Navigation Panel */}
      {isMenuOpen && (
        <div 
          id="fullscreen-glass-menu"
          className="fixed inset-0 z-50 flex flex-col bg-[#07090e]/95 backdrop-blur-2xl text-slate-100 overflow-y-auto animate-in fade-in duration-200"
        >
          {/* Header inside Menu */}
          <div className="sticky top-0 z-10 flex items-center justify-between px-4 sm:px-8 py-4 sm:py-5 border-b border-white/[0.08] bg-[#07090e]/80 backdrop-blur-md">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-blue-600/30 border border-blue-500/30 flex items-center justify-center text-blue-300 font-bold">
                M
              </div>
              <div>
                <h2 className="font-bold text-base text-white tracking-tight">MDRC Navigation</h2>
                <p className="text-xs text-slate-400">Multi-Disciplinary Research Centre • Nagaland University</p>
              </div>
            </div>

            <button
              id="close-menu-panel-btn"
              onClick={() => setIsMenuOpen(false)}
              className="p-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-slate-200 transition-colors focus:outline-none"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Direct Links Ribbon */}
          <div className="px-4 sm:px-8 py-3 bg-white/[0.02] border-b border-white/[0.04] flex flex-wrap items-center gap-2 text-xs">
            <span className="text-slate-400 text-xs font-medium mr-2">Quick Jump:</span>
            <button
              onClick={() => handleNavClick('home')}
              className="px-3 py-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white transition-colors"
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick('coordinator')}
              className="px-3 py-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white transition-colors"
            >
              Coordinator
            </button>
            <button
              onClick={() => handleNavClick('faculty')}
              className="px-3 py-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white transition-colors"
            >
              Faculty Details
            </button>
            <button
              onClick={() => handleNavClick('syllabus')}
              className="px-3 py-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white transition-colors"
            >
              Syllabus
            </button>
            <button
              onClick={() => handleNavClick('grievances')}
              className="px-3 py-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white transition-colors"
            >
              Grievances Form
            </button>
            <button
              onClick={() => handleNavClick('payment-portal')}
              className="px-3 py-1 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 transition-colors flex items-center gap-1"
            >
              <CreditCard className="w-3 h-3" />
              Payment Portal
            </button>
            <a
              href="https://nagalanduniversity.ac.in/about/genesis"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 text-blue-300 transition-colors flex items-center gap-1"
            >
              Nagaland University Genesis
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          {/* Navigation Grid (Hierarchical Tree) */}
          <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-8 py-6 sm:py-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {navCategories.map((category) => (
                <div 
                  key={category.id}
                  className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-4 sm:p-5 hover:border-white/[0.12] transition-colors"
                >
                  <div className="flex items-center space-x-2.5 mb-3 pb-2.5 border-b border-white/[0.06]">
                    <div className="p-1.5 rounded-lg bg-white/[0.04]">
                      {category.icon}
                    </div>
                    <h3 className="text-xs font-bold tracking-widest text-slate-200 uppercase">
                      {category.title}
                    </h3>
                  </div>

                  <ul className="space-y-1">
                    {category.items.map((item, idx) => (
                      <li key={idx}>
                        <button
                          onClick={item.action}
                          className="w-full text-left px-3 py-2 rounded-xl text-sm text-slate-300 hover:text-white hover:bg-white/[0.06] active:bg-white/[0.09] transition-all flex items-center justify-between group"
                        >
                          <span className="truncate">{item.label}</span>
                          <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all opacity-70" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Bottom Footer inside Menu */}
            <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
              <p>
                Multi-Disciplinary Research Centre • Nagaland University, Lumami
              </p>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 transition-colors cursor-pointer"
                >
                  Return to Page
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
