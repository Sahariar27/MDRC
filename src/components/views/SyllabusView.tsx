import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { 
  ArrowLeft, 
  Download, 
  ExternalLink, 
  FileText, 
  BookOpen, 
  GraduationCap, 
  Layers, 
  Search,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { Breadcrumbs } from '../Breadcrumbs';

interface SubjectSyllabus {
  id: string;
  name: string;
  department: string;
  pdfUrl: string;
  description: string;
  badge?: string;
  iconColor: string;
}

export const SyllabusView: React.FC = () => {
  const { navigateBack, siteConfig } = useData();
  const [searchQuery, setSearchQuery] = useState('');

  const subjects: SubjectSyllabus[] = [
    {
      id: 'botany',
      name: 'Botany',
      department: 'Department of Botany',
      pdfUrl: 'https://nagalanduniversity.ac.in/file/documents/bFiwfTBJ9MajRWx79UbbFP0A4Vc22iizxhI6AY57.pdf',
      description: 'FYUGP curriculum covering plant taxonomy, Himalayan biodiversity, ethnobotany & molecular botany.',
      badge: 'B.Sc. Major',
      iconColor: 'emerald'
    },
    {
      id: 'chemistry',
      name: 'Chemistry',
      department: 'Department of Chemistry',
      pdfUrl: 'https://nagalanduniversity.ac.in/file/documents/yrQ4T6T5MQlfaE8kO9aInd3x0SNKfB3oRK3EH8T0.pdf',
      description: 'Comprehensive syllabus for organic synthesis, physical chemistry, analytical instruments & materials.',
      badge: 'B.Sc. Major',
      iconColor: 'blue'
    },
    {
      id: 'mathematics',
      name: 'Mathematics',
      department: 'Department of Mathematics',
      pdfUrl: 'https://nagalanduniversity.ac.in/file/documents/sejGvtXxbCeGpmVfCm2XmxAM30TvlGaL2nnu69aV.pdf',
      description: 'Real & complex analysis, algebra, differential equations, computational math & numerical methods.',
      badge: 'B.Sc. Major',
      iconColor: 'amber'
    },
    {
      id: 'physics-without-research',
      name: 'Physics without Research',
      department: 'Department of Physics',
      pdfUrl: 'https://nagalanduniversity.ac.in/file/documents/mEkp670QBClZoNkuHs2kI2ipI0jJ4OD1kzELYDqy.pdf',
      description: 'Standard 3-Year / 4-Year B.Sc. (Honours) physics coursework track with experimental laboratory modules.',
      badge: 'Honours Track',
      iconColor: 'cyan'
    },
    {
      id: 'physics-with-research',
      name: 'Physics with Research',
      department: 'Department of Physics',
      pdfUrl: 'https://nagalanduniversity.ac.in/file/documents/fz3GHGhn5QNWLmrBYK5Qg1mPVgPtwCI3fMOGdobv.pdf',
      description: 'Advanced 4-Year B.Sc. (Honours with Research) track with supervised research dissertation & direct Ph.D. path.',
      badge: 'Research Track',
      iconColor: 'indigo'
    },
    {
      id: 'zoology',
      name: 'Zoology',
      department: 'Department of Zoology',
      pdfUrl: 'https://nagalanduniversity.ac.in/file/documents/XAhXSJdi5Eo11TtjbTE7wlboNSHDHgeA9xE9ePI7.pdf',
      description: 'FYUGP curriculum focusing on faunal diversity, animal physiology, genetics, ecology & biodiversity.',
      badge: 'B.Sc. Major',
      iconColor: 'rose'
    }
  ];

  const allSyllabusPortalUrl = 'https://nagalanduniversity.ac.in/links/page/dynp-nep-fyugp-syllabus';

  const filteredSubjects = subjects.filter(subject => 
    subject.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    subject.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
    subject.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOpenSyllabus = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16 animate-fadeIn">
      {/* Semantic Breadcrumbs: Home > Academics > Syllabus */}
      <Breadcrumbs items={[{ label: 'Academics', view: 'academics' }, { label: 'Curriculum & Syllabus' }]} />

      {/* Back Button */}
      <button
        id="btn-back-home-syllabus"
        onClick={navigateBack}
        className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white mb-6 px-3.5 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] transition-all cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Home</span>
      </button>

      {/* Page Header */}
      <div className="mb-8 pb-6 border-b border-white/[0.08]">
        <div className="flex items-center gap-2.5 mb-2.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">
            Nagaland University • NEP FYUGP
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white">
          Syllabus
        </h1>
        <p className="text-sm sm:text-base text-slate-400 mt-2.5 max-w-2xl leading-relaxed">
          Select your academic subject below to view and download your official curriculum syllabus under the Four-Year Undergraduate Programme (FYUGP).
        </p>

        {/* Search filter bar */}
        <div className="mt-6 relative max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            id="input-search-syllabus"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search subject (e.g., Botany, Physics, Chemistry)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/80 border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 transition-all"
          />
        </div>
      </div>

      {/* Subject Syllabus Cards List */}
      <div className="space-y-4 mb-10">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Available Subject Syllabi ({filteredSubjects.length})
          </h2>
          <span className="text-xs text-slate-500 font-medium">
            Official PDF Documents
          </span>
        </div>

        {filteredSubjects.length === 0 ? (
          <div className="p-8 rounded-2xl bg-slate-900/40 border border-white/[0.08] text-center text-slate-400 text-sm">
            No subjects matched your search "{searchQuery}".
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredSubjects.map((subject) => (
              <div
                key={subject.id}
                id={`card-syllabus-${subject.id}`}
                className="p-5 sm:p-6 rounded-2xl bg-slate-900/60 hover:bg-slate-900/90 border border-white/[0.08] hover:border-emerald-500/30 transition-all shadow-lg flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 group-hover:scale-105 transition-transform">
                        <BookOpen className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-emerald-300 transition-colors">
                          {subject.name}
                        </h3>
                        <p className="text-xs text-slate-400 font-medium">
                          {subject.department}
                        </p>
                      </div>
                    </div>

                    {subject.badge && (
                      <span className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white/[0.05] text-slate-300 border border-white/[0.08] whitespace-nowrap">
                        {subject.badge}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed mb-5">
                    {subject.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between">
                  <button
                    id={`btn-view-syllabus-${subject.id}`}
                    onClick={() => handleOpenSyllabus(subject.pdfUrl)}
                    className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white text-xs sm:text-sm font-semibold tracking-wide transition-all shadow-md shadow-emerald-900/20 flex items-center justify-center gap-2 cursor-pointer group-hover:shadow-emerald-600/25"
                  >
                    <span>Click to view your syllabus</span>
                    <ExternalLink className="w-4 h-4 opacity-80" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* To view all other Syllabus Banner */}
      <div 
        id="card-view-all-other-syllabus"
        className="p-6 sm:p-7 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-emerald-950/40 border border-emerald-500/30 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-5"
      >
        <div className="space-y-1.5 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 text-[11px] font-bold uppercase tracking-wider">
              Central University Portal
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
            To view all other Syllabus
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
            Access the complete centralized Nagaland University curriculum repository for all undergraduate disciplines and semester frameworks.
          </p>
        </div>

        <button
          id="btn-open-all-other-syllabus"
          onClick={() => handleOpenSyllabus(allSyllabusPortalUrl)}
          className="px-6 py-3.5 rounded-xl bg-white hover:bg-slate-100 text-slate-950 font-bold text-xs sm:text-sm tracking-wide transition-all shadow-lg shadow-white/10 whitespace-nowrap flex items-center gap-2 cursor-pointer flex-shrink-0"
        >
          <span>Click to view all other syllabus</span>
          <ExternalLink className="w-4 h-4 text-slate-950" />
        </button>
      </div>
    </div>
  );
};
