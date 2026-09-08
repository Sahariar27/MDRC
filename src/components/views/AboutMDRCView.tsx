import React from 'react';
import { useData } from '../../context/DataContext';
import { 
  ArrowLeft, 
  Building2, 
  Sparkles, 
  ExternalLink, 
  Compass, 
  Layers, 
  Lightbulb, 
  Microscope, 
  Users,
  MapPin,
  Mail,
  Phone
} from 'lucide-react';
import { Breadcrumbs } from '../Breadcrumbs';

export const AboutMDRCView: React.FC = () => {
  const { siteConfig, navigateBack, setActiveView } = useData();

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16">
      {/* Semantic Breadcrumbs */}
      <Breadcrumbs items={[{ label: 'About MDRC' }]} />

      {/* Back Button */}
      <button
        onClick={navigateBack}
        className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white mb-6 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Home</span>
      </button>

      {/* Header Banner */}
      <div className="p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-slate-900/90 via-slate-900/60 to-blue-950/40 border border-white/10 shadow-2xl backdrop-blur-xl mb-8 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider">
          <Building2 className="w-3.5 h-3.5" />
          <span>Central Academic & Research Entity</span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
          About MDRC — Multidisciplinary Research Centre
        </h1>

        <div className="flex flex-wrap items-center gap-2 text-slate-300 text-xs sm:text-sm font-medium">
          <span className="text-blue-400 font-semibold">{siteConfig.centreName}</span>
          <span>•</span>
          <span>{siteConfig.subTitle}</span>
          <span>•</span>
          <span className="text-slate-400">{siteConfig.universityName}</span>
        </div>

        {/* University Genesis Card */}
        <div className="mt-4 p-4 rounded-2xl bg-black/40 border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs text-slate-300 leading-relaxed">
            <span className="font-semibold text-white">Nagaland University</span> (A Central University Established by an Act of Parliament 1989)
          </div>
          <a
            href={siteConfig.universityUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-xs font-semibold text-slate-200 hover:text-white transition-colors flex-shrink-0"
          >
            <span>About University</span>
            <ExternalLink className="w-3 h-3 text-slate-400" />
          </a>
        </div>
      </div>

      {/* Core About Text */}
      <div className="p-6 sm:p-10 rounded-3xl bg-slate-900/50 border border-white/[0.08] shadow-xl backdrop-blur-xl space-y-6 mb-8">
        <div className="flex items-center gap-2.5 pb-2 border-b border-white/[0.06]">
          <span className="w-1.5 h-4 bg-blue-500 rounded-full"></span>
          <h2 className="text-sm sm:text-base font-bold tracking-widest text-slate-200 uppercase">
            Centre Mandate & Institutional Purpose
          </h2>
        </div>

        <div className="space-y-5 text-slate-200 text-sm sm:text-base leading-relaxed font-normal">
          <div className="p-5 rounded-2xl bg-blue-500/[0.04] border-l-4 border-blue-500 border-t border-r border-b border-white/[0.06]">
            <p className="font-medium text-slate-100 text-sm sm:text-base leading-relaxed">
              The Multidisciplinary Research Centre (MDRC) serves as a dynamic environment for fostering progress in research, innovation, product development, and the practical application of science and technology.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-emerald-500/[0.04] border-l-4 border-emerald-500 border-t border-r border-b border-white/[0.06]">
            <p className="font-medium text-slate-200 text-sm sm:text-base leading-relaxed">
              The MDRC has been established with an aim for Multidisciplinary collaboration among faculty and students which can lead to innovative research breakthrough. It also aims to bridge the gap between research and practical application by actively engaging in cutting-edge research and development endeavour.
            </p>
          </div>
        </div>

        {/* Core Pillars / Relevant Focus Areas */}
        <div className="pt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-black/40 border border-white/[0.06] space-y-2">
            <div className="w-8 h-8 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              Multidisciplinary Synergy
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Encouraging cross-faculty collaboration among Physical, Chemical, Biological, and Mathematical Sciences.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-black/40 border border-white/[0.06] space-y-2">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Lightbulb className="w-4 h-4" />
            </div>
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              Innovation & Development
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Accelerating product development and translation of scientific concepts into practical societal solutions.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-black/40 border border-white/[0.06] space-y-2">
            <div className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center">
              <Microscope className="w-4 h-4" />
            </div>
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              Cutting-Edge Endeavours
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Engaging in high-precision experimental research, analytical instrumentation, and advanced computational inquiry.
            </p>
          </div>
        </div>
      </div>

      {/* Quick Access Actions */}
      <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
        <button
          onClick={() => {
            setActiveView('vision');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white shadow-lg shadow-blue-600/20 transition-all cursor-pointer"
        >
          View NEP Exit Options (1 to 4 Years)
        </button>
        <button
          onClick={() => {
            setActiveView('departments');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="px-5 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-semibold text-slate-200 transition-all cursor-pointer"
        >
          Centre Overview & Departments
        </button>
        <button
          onClick={() => {
            setActiveView('coordinator');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="px-5 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-semibold text-slate-200 transition-all cursor-pointer"
        >
          About Coordinator
        </button>
      </div>
    </div>
  );
};
