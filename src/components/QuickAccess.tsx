import React from 'react';
import { useData } from '../context/DataContext';
import { 
  Building2, 
  GraduationCap, 
  FlaskConical, 
  BookOpen, 
  CreditCard, 
  FileText, 
  FolderDown, 
  ChevronRight,
  Sparkles
} from 'lucide-react';

export const QuickAccess: React.FC = () => {
  const { setActiveView, setAcademicTab } = useData();

  // Exactly 7 items requested
  const quickItems = [
    {
      id: 'qa-coordinator',
      title: 'Coordinator Desk',
      description: 'Official message & leadership profile',
      icon: <Building2 className="w-5 h-5 text-blue-400" />,
      action: () => {
        setActiveView('coordinator');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    {
      id: 'qa-academics',
      title: 'Undergraduate Programmes',
      description: 'B.Sc. Honours & Research curriculum',
      icon: <GraduationCap className="w-5 h-5 text-emerald-400" />,
      action: () => {
        setActiveView('academics');
        setAcademicTab('programmes');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    {
      id: 'qa-research',
      title: 'Research & Facilities',
      description: 'Interdisciplinary research & instrumentation',
      icon: <FlaskConical className="w-5 h-5 text-cyan-400" />,
      action: () => {
        setActiveView('research');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    {
      id: 'qa-library',
      title: 'Library & Reading Room',
      description: 'Academic texts, e-resources & facilities',
      icon: <BookOpen className="w-5 h-5 text-indigo-400" />,
      action: () => {
        setActiveView('library');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    {
      id: 'qa-admissions',
      title: 'Admissions & Eligibility',
      description: 'Seat intake & qualification guidelines',
      icon: <FileText className="w-5 h-5 text-rose-400" />,
      action: () => {
        setActiveView('admissions');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    {
      id: 'qa-downloads',
      title: 'Syllabi & Documents',
      description: 'FYUGP syllabus repository & downloads',
      icon: <FolderDown className="w-5 h-5 text-amber-400" />,
      action: () => {
        setActiveView('syllabus');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    {
      id: 'qa-payment',
      title: 'Fee Payment Portal',
      description: 'Official university fee & dues gateway',
      icon: <CreditCard className="w-5 h-5 text-emerald-300" />,
      action: () => {
        setActiveView('payment-portal');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
      isHighlight: true
    }
  ];

  return (
    <section 
      id="section-quick-access" 
      className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 sm:mb-16"
      aria-label="Quick Access Section"
    >
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2.5">
          <span className="w-1.5 h-4 bg-emerald-400 rounded-full"></span>
          <h3 className="text-xs sm:text-sm font-bold tracking-widest text-slate-200 uppercase">
            Quick Access
          </h3>
        </div>
        <span className="text-[11px] text-slate-500 font-mono uppercase tracking-wider">
          7 Primary Links
        </span>
      </div>

      {/* Grid: 2 columns on mobile, 3 or 4 columns on desktop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
        {quickItems.map((item) => (
          <button
            key={item.id}
            id={item.id}
            onClick={item.action}
            className={`w-full text-left p-4 sm:p-5 rounded-2xl transition-all cursor-pointer group flex items-start justify-between relative overflow-hidden ${
              item.isHighlight
                ? 'bg-emerald-950/20 hover:bg-emerald-950/35 border border-emerald-500/30 hover:border-emerald-500/50 shadow-[0_4px_24px_rgba(16,185,129,0.08)]'
                : 'bg-slate-900/40 hover:bg-slate-900/70 border border-white/[0.07] hover:border-blue-500/30 shadow-[0_4px_20px_rgba(0,0,0,0.3)]'
            }`}
          >
            <div className="flex items-start space-x-3.5 pr-2">
              <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06] group-hover:scale-105 group-hover:bg-white/[0.08] transition-all flex-shrink-0 mt-0.5">
                {item.icon}
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-100 group-hover:text-white tracking-tight flex items-center gap-1.5">
                  {item.title}
                </h4>
                <p className="text-xs text-slate-400 mt-1 leading-snug">
                  {item.description}
                </p>
              </div>
            </div>

            <div className="p-1.5 rounded-lg bg-white/[0.03] text-slate-500 group-hover:text-white group-hover:bg-white/[0.08] transition-all self-center flex-shrink-0">
              <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};
