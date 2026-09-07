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
      setIsScrolled(window.scrollY > 10);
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
      icon: <Users className="w-4 h-4 text-amber-400" />,
      items: [
        { label: 'Coordinator', action: () => handleNavClick('coordinator') },
        { label: 'Teaching Faculty', action: () => handleNavClick('faculty') },
        { label: 'Research Staff', action: () => handleNavClick('faculty') },
        { label: 'Administrative Staff', action: () => handleNavClick('faculty') },
        { label: 'Technical Staff', action: () => handleNavClick('faculty') },
      ]
    },
    {
      id: 'departments',
      title: 'DEPARTMENTS & DISCIPLINES',
      icon: <Layers className="w-4 h-4 text-purple-400" />,
      items: [
        { label: 'Botany', action: () => handleNavClick('departments') },
        { label: 'Chemistry', action: () => handleNavClick('departments') },
        { label: 'Mathematics', action: () => handleNavClick('departments') },
        { label: 'Physics', action: () => handleNavClick('departments') },
        { label: 'Zoology', action: () => handleNavClick('departments') },
        { label: 'Interdisciplinary Labs', action: () => handleNavClick('departments') },
      ]
    },
    {
      id: 'facilities',
      title: 'INFRASTRUCTURE & FACILITIES',
      icon: <BookOpen className="w-4 h-4 text-indigo-400" />,
      items: [
        { label: 'Central Instrumentation Facility', action: () => handleNavClick('facilities') },
        { label: 'Laboratories', action: () => handleNavClick('facilities') },
        { label: 'MDRC Library & Reading Room', action: () => handleNavClick('library') },
        { label: 'Computing & IT Facilities', action: () => handleNavClick('facilities') },
        { label: 'Seminar Halls & Classrooms', action: () => handleNavClick('facilities') },
        { label: 'Hostel & Student Amenities', action: () => handleNavClick('facilities') },
      ]
    },
    {
      id: 'admissions',
      title: 'ADMISSIONS',
      icon: <FileText className="w-4 h-4 text-rose-400" />,
      items: [
        { label: 'Admission Guidelines & Eligibility', action: () => handleNavClick('admissions') },
        { label: 'Seat Matrix & Intake', action: () => handleNavClick('admissions') },
        { label: 'Important Dates', action: () => handleNavClick('admissions') },
        { label: 'Fee Structure', action: () => handleNavClick('payment-portal') },
        { label: 'Online Fee Payment Gateway', action: () => handleNavClick('payment-portal') },
        { label: 'How to Apply', action: () => handleNavClick('admissions') },
      ]
    },
    {
      id: 'downloads',
      title: 'NOTICES & DOWNLOADS',
      icon: <FolderDown className="w-4 h-4 text-orange-400" />,
      items: [
        { label: 'Official Notifications', action: () => handleNavClick('home') },
        { label: 'Academic Calendar', action: () => handleNavClick('downloads') },
        { label: 'Prospectus & Brochures', action: () => handleNavClick('downloads') },
        { label: 'Application Forms & Proformas', action: () => handleNavClick('downloads') },
        { label: 'Syllabus PDF Repository', action: () => handleNavClick('syllabus') },
        { label: 'Research Guidelines', action: () => handleNavClick('downloads') },
      ]
    },
    {
      id: 'contact',
      title: 'CONTACT & HELP',
      icon: <Phone className="w-4 h-4 text-teal-400" />,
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
        className={`sticky top-0 z-40 w-full transition-all duration-200 ${
          isScrolled 
            ? 'bg-slate-950/90 backdrop-blur-md border-b border-white/[0.08] shadow-lg shadow-black/40' 
            : 'bg-slate-950/60 backdrop-blur-sm border-b border-white/[0.05]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
          {/* Brand / Logo */}
          <button 
            id="brand-logo-btn"
            onClick={() => handleNavClick('home')}
            className="flex items-center space-x-3 text-left group focus:outline-none focus:ring-2 focus:ring-blue-500/50 rounded-xl p-1"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white p-0.5 shadow-md ring-1 ring-white/20 group-hover:ring-blue-400 transition-all flex-shrink-0 overflow-hidden flex items-center justify-center">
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
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block"></span>
              </span>
              <span className="text-[11px] sm:text-xs text-slate-400 font-medium tracking-wide uppercase">
                Nagaland University
              </span>
            </div>
          </button>

          {/* Desktop Minimal Access Buttons */}
          <nav className="hidden lg:flex items-center space-x-1">
            <button
              id="desktop-nav-home"
              onClick={() => handleNavClick('home')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                activeView === 'home' 
                  ? 'text-white bg-white/10 shadow-sm' 
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              Home
            </button>
            <button
              id="desktop-nav-coordinator"
              onClick={() => handleNavClick('coordinator')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                activeView === 'coordinator' 
                  ? 'text-white bg-white/10 shadow-sm' 
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              Coordinator
            </button>
            <button
              id="desktop-nav-faculty"
              onClick={() => handleNavClick('faculty')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                activeView === 'faculty' 
                  ? 'text-white bg-white/10 shadow-sm' 
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              Faculty
            </button>
            <button
              id="desktop-nav-grievance"
              onClick={() => handleNavClick('grievances')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                activeView === 'grievances' 
                  ? 'text-white bg-white/10 shadow-sm' 
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              Grievance
            </button>
            <button
              id="desktop-nav-payment"
              onClick={() => handleNavClick('payment-portal')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all flex items-center gap-1.5 ${
                activeView === 'payment-portal' 
                  ? 'text-emerald-300 bg-emerald-950/40 border border-emerald-500/30' 
                  : 'text-slate-300 hover:text-emerald-300 hover:bg-emerald-950/20'
              }`}
            >
              <CreditCard className="w-3.5 h-3.5 text-emerald-400" />
              Payment
            </button>
          </nav>

          {/* Right Action: Full Hamburger / Mega Menu Button */}
          <div className="flex items-center space-x-3">
            <button
              id="hamburger-menu-toggle-btn"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Close navigation menu" : "Open full navigation menu"}
              className="relative px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] active:bg-white/[0.14] border border-white/[0.1] text-slate-100 flex items-center gap-2.5 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-400/50 shadow-sm"
            >
              {isMenuOpen ? (
                <>
                  <X className="w-5 h-5 text-slate-200" />
                  <span className="hidden sm:inline text-xs font-semibold tracking-wider uppercase text-slate-200">Close</span>
                </>
              ) : (
                <>
                  <Menu className="w-5 h-5 text-slate-200" />
                  <span className="hidden sm:inline text-xs font-semibold tracking-wider uppercase text-slate-200">Menu</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Glassmorphic Navigation Panel */}
      {isMenuOpen && (
        <div 
          id="mega-navigation-overlay"
          className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-xl flex flex-col animate-in fade-in duration-200 overflow-y-auto"
        >
          {/* Header Inside Menu */}
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-5 border-b border-white/[0.08] flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-full bg-white p-0.5 overflow-hidden flex items-center justify-center">
                <img
                  src="/assets/img/mdrc-logo.png"
                  alt="Nagaland University MDRC Logo"
                  className="w-full h-full object-contain rounded-full"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h2 className="text-white font-bold text-base tracking-tight leading-none">MDRC Navigation</h2>
                <p className="text-slate-400 text-xs font-normal mt-0.5">Nagaland University Official Portal</p>
              </div>
            </div>

            <button
              onClick={() => setIsMenuOpen(false)}
              className="p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-slate-300 hover:text-white transition-colors cursor-pointer"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Quick Access Top Strip Inside Overlay */}
          <div className="bg-slate-900/60 border-b border-white/[0.05] py-3 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 text-slate-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                <span>Central Multi-Disciplinary Research Centre</span>
              </div>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => handleNavClick('payment-portal')}
                  className="text-emerald-400 hover:text-emerald-300 flex items-center gap-1.5 font-medium transition-colors cursor-pointer"
                >
                  <CreditCard className="w-3.5 h-3.5" />
                  <span>Fee Payment Gateway</span>
                </button>
                <a
                  href={siteConfig.universityUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 flex items-center gap-1 font-medium transition-colors"
                >
                  <span>University Genesis</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Categories Grid */}
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {navCategories.map((cat) => (
                <div 
                  key={cat.id} 
                  className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-white/[0.12] transition-all space-y-3"
                >
                  <div className="flex items-center space-x-2.5 pb-2 border-b border-white/[0.06]">
                    <div className="p-1.5 rounded-lg bg-white/[0.04]">
                      {cat.icon}
                    </div>
                    <h3 className="text-xs font-bold tracking-widest text-slate-200 uppercase">
                      {cat.title}
                    </h3>
                  </div>

                  <ul className="space-y-1.5">
                    {cat.items.map((item, idx) => (
                      <li key={idx}>
                        <button
                          onClick={item.action}
                          className="w-full text-left py-1.5 px-2.5 rounded-lg text-xs sm:text-sm text-slate-300 hover:text-white hover:bg-white/[0.06] flex items-center justify-between group transition-colors cursor-pointer"
                        >
                          <span className="group-hover:translate-x-1 transition-transform">
                            {item.label}
                          </span>
                          <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-slate-300 transition-colors flex-shrink-0" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Footer inside Menu */}
          <div className="border-t border-white/[0.08] bg-slate-950/80 py-4 px-4 sm:px-6 lg:px-8 mt-auto">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
              <p>© {new Date().getFullYear()} MDRC, Nagaland University. All rights reserved.</p>
              <div className="flex items-center space-x-4">
                <button 
                  onClick={() => handleNavClick('coordinator')} 
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Coordinator's Desk
                </button>
                <span>•</span>
                <button 
                  onClick={() => handleNavClick('grievances')} 
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Grievance Redressal
                </button>
                <span>•</span>
                <button 
                  onClick={() => handleNavClick('contact')} 
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contact Info
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
