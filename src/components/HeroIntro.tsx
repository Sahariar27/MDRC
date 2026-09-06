import React from 'react';
import { motion } from 'motion/react';
import { useData } from '../context/DataContext';
import { ExternalLink, Sparkles, Building } from 'lucide-react';

export const HeroIntro: React.FC = () => {
  const { siteConfig } = useData();

  return (
    <div className="w-full pt-24 sm:pt-28 pb-6 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      {/* SECTION 1 — MDRC INTRODUCTION */}
      <motion.section 
        id="section-mdrc-introduction"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="text-center sm:text-left mb-10 sm:mb-12"
      >
        {/* Subtle Tagline / Eyebrow */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/[0.08] border border-blue-500/20 text-blue-300 text-xs font-medium tracking-wider uppercase mb-5 sm:mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
          <span>Central Academic & Research Entity</span>
        </div>

        {/* Large Prominent Display */}
        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight text-white mb-3">
          {siteConfig.centreName}
        </h1>

        <h2 className="text-lg sm:text-2xl lg:text-3xl font-semibold tracking-wider text-slate-200 uppercase mb-2 text-balance">
          {siteConfig.subTitle}
        </h2>

        <div className="flex items-center justify-center sm:justify-start gap-2.5 text-emerald-400 text-sm sm:text-base font-semibold tracking-widest uppercase">
          <span className="w-2 h-0.5 bg-emerald-400 rounded-full"></span>
          <h3>{siteConfig.universityName}</h3>
          <span className="w-2 h-0.5 bg-emerald-400 rounded-full"></span>
        </div>
      </motion.section>

      {/* SECTION 2 — UNIVERSITY DETAILS */}
      <motion.section
        id="section-university-details"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        className="mb-8"
      >
        <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.025] border border-white/[0.06] backdrop-blur-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 shadow-sm hover:border-white/[0.1] transition-colors">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20 flex-shrink-0">
              <Building className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold tracking-wider text-slate-300 uppercase">
                University Details
              </h4>
              <p className="text-xs text-slate-400">
                Nagaland University (A Central University Established by an Act of Parliament 1989)
              </p>
            </div>
          </div>

          <a
            id="link-about-university"
            href={siteConfig.universityUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600/20 hover:bg-blue-600/30 active:bg-blue-600/40 text-blue-300 hover:text-white text-xs sm:text-sm font-semibold tracking-wide border border-blue-500/30 transition-all cursor-pointer group shadow-sm flex-shrink-0"
          >
            <span>About University</span>
            <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>
      </motion.section>

      {/* SECTION 3 — ABOUT MDRC */}
      <motion.section
        id="section-about-mdrc"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="mb-10 sm:mb-12"
      >
        <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/40 backdrop-blur-xl border border-white/[0.08] shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]">
          <div className="flex items-center gap-2.5 mb-5">
            <span className="w-1.5 h-4 bg-blue-500 rounded-full"></span>
            <h3 className="text-xs sm:text-sm font-bold tracking-widest text-slate-200 uppercase">
              About MDRC
            </h3>
          </div>

          <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed font-normal">
            <p className="border-l-2 border-white/10 pl-3 sm:pl-4">
              {siteConfig.aboutP1}
            </p>
            <p className="border-l-2 border-white/10 pl-3 sm:pl-4">
              {siteConfig.aboutP2}
            </p>
          </div>
        </div>
      </motion.section>
    </div>
  );
};
