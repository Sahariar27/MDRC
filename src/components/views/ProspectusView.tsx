import React from 'react';
import { useData } from '../../context/DataContext';
import { ArrowLeft, BookOpen, FileText, Download, ExternalLink } from 'lucide-react';

export const ProspectusView: React.FC = () => {
  const { navigateBack } = useData();
  const brochureUrl = 'https://nagalanduniversity.ac.in/file/documents/mdrc-brochure-june-2026.pdf';

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-20">
      {/* Back Navigation */}
      <button
        onClick={navigateBack}
        className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white mb-6 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Previous Page</span>
      </button>

      {/* Page Header */}
      <div className="mb-8 pb-6 border-b border-white/[0.08]">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-2">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Official Publications</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-1">
          Prospectus & Brochure
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-2xl leading-relaxed">
          Comprehensive institutional documentation detailing academic programs, research facilities, and admissions at the Multi-Disciplinary Research Centre.
        </p>
      </div>

      {/* Content Section */}
      <div className="space-y-6">
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-white/[0.08] backdrop-blur-md shadow-xl space-y-4">
          <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
            About the MDRC Information Brochure
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            The Multi-Disciplinary Research Centre (MDRC), Nagaland University, brings together interdisciplinary scientific exploration across Botany, Chemistry, Mathematics, Physics, and Zoology. The official information brochure provides candidates, scholars, and collaborators with detailed insights into our curriculum structure, state-of-the-art laboratory infrastructure, faculty expertise, and admission guidelines.
          </p>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Prospective students and researchers are encouraged to download and review the brochure for complete orientation on coursework, evaluation criteria, and institutional regulations.
          </p>
        </div>

        {/* Brochure Download Card */}
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-900/80 to-slate-950/90 border border-blue-500/20 shadow-xl relative overflow-hidden">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0 text-blue-400">
                <FileText className="w-6 h-6 text-amber-400" />
              </div>
              <div className="space-y-1">
                <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-300 text-[11px] font-semibold uppercase tracking-wider">
                  Official PDF Document
                </span>
                <h3 className="text-base sm:text-lg font-bold text-white">
                  MDRC Information Brochure (June 2026)
                </h3>
                <p className="text-xs text-slate-400 max-w-md">
                  Nagaland University Multi-Disciplinary Research Centre Official Prospectus & Information Brochure.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
              <a
                href={brochureUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30 transition-all cursor-pointer"
              >
                <span>View / Download Brochure</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center gap-2 text-[11px] text-slate-400">
            <span className="font-semibold text-slate-300">Direct Link:</span>
            <a 
              href={brochureUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline truncate"
            >
              {brochureUrl}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
