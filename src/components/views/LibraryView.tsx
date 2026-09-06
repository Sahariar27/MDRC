import React from 'react';
import { useData } from '../../context/DataContext';
import { ArrowLeft, BookOpen, ExternalLink, Library, Bookmark, Bell, SlidersHorizontal } from 'lucide-react';

export const LibraryView: React.FC = () => {
  const { library, setActiveView } = useData();

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16">
      {/* Back Button */}
      <button
        onClick={() => {
          setActiveView('home');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white mb-6 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Home</span>
      </button>

      {/* Page Header */}
      <div className="mb-8 pb-4 border-b border-white/[0.08]">
        <div>
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
            Knowledge Resources
          </span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white mt-1">
            Library & Digital Repository
          </h1>
        </div>
      </div>

      {/* Overview Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/40 border border-white/[0.08] backdrop-blur-xl shadow-2xl mb-8 space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Library className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight">
              {library.title}
            </h2>
            <p className="text-xs text-slate-400">Nagaland University Academic & Research Network</p>
          </div>
        </div>

        <p className="text-sm text-slate-300 leading-relaxed">
          {library.overview}
        </p>

        {library.portalUrl && (
          <div className="pt-2">
            <a
              href={library.portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-600/20 hover:bg-cyan-600/30 active:bg-cyan-600/40 text-cyan-200 text-xs sm:text-sm font-semibold border border-cyan-500/30 transition-all group"
            >
              <span>Access Nagaland University Central Library Portal</span>
              <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>
        )}
      </div>

      {/* Online Resources Grid */}
      <div className="mb-8">
        <div className="flex items-center gap-2.5 mb-4">
          <span className="w-1.5 h-4 bg-cyan-400 rounded-full"></span>
          <h3 className="text-xs sm:text-sm font-bold tracking-widest text-slate-200 uppercase">
            Online Consortiums & Resources
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {library.resources.map((res, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-cyan-500/30 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-300 w-fit mb-3">
                  <Bookmark className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold text-white tracking-tight mb-2">
                  {res.name}
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  {res.description}
                </p>
              </div>

              <a
                href={res.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors pt-2 border-t border-white/[0.05]"
              >
                <span>Access Gateway</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Official Library Forms Section */}
      <div className="mb-8 p-6 sm:p-7 rounded-3xl bg-slate-900/60 border border-cyan-500/20 backdrop-blur-xl shadow-xl">
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/[0.08]">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-4 bg-cyan-400 rounded-full"></span>
            <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">
              Library Forms
            </h3>
          </div>
          <span className="text-[11px] font-semibold text-cyan-300 bg-cyan-500/15 px-2.5 py-0.5 rounded-full border border-cyan-500/20">
            Official Requisitions
          </span>
        </div>

        <div className="space-y-3">
          {/* 1. Indian Research Information Network System */}
          <div className="p-3.5 sm:p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-cyan-500/30 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 group">
            <div className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-lg bg-cyan-500/10 text-cyan-300 font-mono text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                1
              </span>
              <div>
                <a
                  href="https://nagalanduniversity.ac.in/file/Files/forms/student/NU-IRINS.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-white group-hover:text-cyan-400 underline decoration-cyan-500/30 hover:decoration-cyan-400 transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Indian Research Information Network System</span>
                  <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
                </a>
                <p className="text-[11px] font-mono text-slate-400 pt-0.5">
                  https://nagalanduniversity.ac.in/file/Files/forms/student/NU-IRINS.pdf
                </p>
              </div>
            </div>
            <a
              href="https://nagalanduniversity.ac.in/file/Files/forms/student/NU-IRINS.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-lg bg-cyan-600/20 hover:bg-cyan-600 text-cyan-200 hover:text-white text-xs font-semibold transition-all self-start sm:self-center flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>Download PDF</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          {/* 2. Library Card */}
          <div className="p-3.5 sm:p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-cyan-500/30 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 group">
            <div className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-lg bg-cyan-500/10 text-cyan-300 font-mono text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                2
              </span>
              <div>
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSdLIevAm2i61li9mIJPQ87B25zCFdoawiNsGMi5--Ywbx9RTA/viewform?usp=send_form&pli=1&authuser=0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-white group-hover:text-cyan-400 underline decoration-cyan-500/30 hover:decoration-cyan-400 transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Library Card</span>
                  <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
                </a>
                <p className="text-[11px] font-mono text-slate-400 pt-0.5 truncate max-w-sm sm:max-w-md">
                  https://docs.google.com/forms/d/e/1FAIpQLSdLIevAm2i61li9mIJPQ87B25zCFdoawiNsGMi5--Ywbx9RTA/...
                </p>
              </div>
            </div>
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSdLIevAm2i61li9mIJPQ87B25zCFdoawiNsGMi5--Ywbx9RTA/viewform?usp=send_form&pli=1&authuser=0"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-lg bg-purple-600/20 hover:bg-purple-600 text-purple-200 hover:text-white text-xs font-semibold transition-all self-start sm:self-center flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>Open Google Form</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          {/* 3. Duplicate Library Card */}
          <div className="p-3.5 sm:p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-cyan-500/30 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 group">
            <div className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-lg bg-cyan-500/10 text-cyan-300 font-mono text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                3
              </span>
              <div>
                <a
                  href="https://library.nagalanduniversity.ac.in/friend/docs/LibraryCardDuplicate.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-white group-hover:text-cyan-400 underline decoration-cyan-500/30 hover:decoration-cyan-400 transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Duplicate Library Card</span>
                  <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
                </a>
                <p className="text-[11px] font-mono text-slate-400 pt-0.5">
                  https://library.nagalanduniversity.ac.in/friend/docs/LibraryCardDuplicate.pdf
                </p>
              </div>
            </div>
            <a
              href="https://library.nagalanduniversity.ac.in/friend/docs/LibraryCardDuplicate.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-lg bg-cyan-600/20 hover:bg-cyan-600 text-cyan-200 hover:text-white text-xs font-semibold transition-all self-start sm:self-center flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>Download PDF</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Library Notices */}
      {library.notices && library.notices.length > 0 && (
        <div className="p-5 sm:p-6 rounded-2xl bg-white/[0.025] border border-white/[0.06]">
          <div className="flex items-center gap-2 mb-3">
            <Bell className="w-4 h-4 text-amber-400" />
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Library Circulars & Access Guidance
            </h4>
          </div>
          <ul className="space-y-2">
            {library.notices.map((notice, i) => (
              <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                <span className="text-cyan-400 font-mono mt-0.5">•</span>
                <span>{notice}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
