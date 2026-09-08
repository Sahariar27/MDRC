import React from 'react';
import { motion } from 'motion/react';
import { useData } from '../context/DataContext';
import { ExternalLink, Sparkles, Building, ArrowRight } from 'lucide-react';

export const HeroIntro: React.FC = () => {
  const { siteConfig, setActiveView } = useData();

  return (
    <div className="w-full pt-8 sm:pt-12 pb-8 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      {/* SECTION 1 — MDRC INTRODUCTION (Centerpiece Header) */}
      <motion.section 
        id="section-mdrc-introduction"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center sm:text-left mb-8 sm:mb-12"
      >
        {/* Subtle Institutional Tag */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-semibold tracking-wider uppercase mb-4">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>MDRC NU • Central Academic & Research Entity</span>
        </div>

        {/* Large Prominent Display - Main SEO H1 */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-3">
          <span className="sr-only">MDRC | Multidisciplinary Research Centre, Nagaland University (NU MDRC / MDRC NU)</span>
          <span aria-hidden="true">{siteConfig.centreName}</span>
        </h1>

        <h2 className="text-base sm:text-xl lg:text-2xl font-semibold tracking-wide text-slate-300 uppercase mb-2 text-balance">
          {siteConfig.subTitle}
        </h2>

        <div className="flex items-center justify-center sm:justify-start gap-2 text-blue-400 text-xs sm:text-sm font-semibold tracking-wider uppercase">
          <span>—</span>
          <h3 className="font-semibold">{siteConfig.universityName}</h3>
          <span>—</span>
        </div>
      </motion.section>

      {/* SECTION 2 — UNIVERSITY DETAILS (Card Layout) */}
      <motion.section
        id="section-university-details"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mb-8"
      >
        <div className="p-5 sm:p-6 rounded-2xl bg-slate-900/60 border border-white/[0.08] backdrop-blur-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg shadow-black/20">
          <div className="flex items-center gap-3.5">
            <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20 flex-shrink-0">
              <Building className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <h4 className="text-xs font-bold tracking-wider text-slate-300 uppercase">
                University Details
              </h4>
              <p className="text-xs sm:text-sm text-slate-400 font-normal mt-0.5">
                Nagaland University (A Central University Established by an Act of Parliament 1989)
              </p>
            </div>
          </div>

          <a
            id="link-about-university"
            href={siteConfig.universityUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.1] text-xs sm:text-sm font-semibold text-slate-200 hover:text-white transition-all cursor-pointer group shadow-sm flex-shrink-0"
          >
            <span>About University</span>
            <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>
      </motion.section>

      {/* SECTION 3 — ABOUT MDRC (Text Layout with Clean Borders) */}
      <motion.section
        id="section-about-mdrc"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mb-10 sm:mb-14"
      >
        <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/40 border border-white/[0.07] backdrop-blur-sm shadow-lg shadow-black/20">
          <div className="flex items-center gap-2.5 mb-4">
            <span className="w-1.5 h-4 bg-blue-500 rounded-full"></span>
            <h3 className="text-xs sm:text-sm font-bold tracking-widest text-slate-200 uppercase">
              About MDRC
            </h3>
          </div>

          <div className="space-y-4 text-slate-300 text-xs sm:text-sm leading-relaxed font-normal">
            <p className="border-l-2 border-blue-500/40 pl-4 text-slate-200 font-medium">
              {siteConfig.aboutP1}
            </p>
            <p className="border-l-2 border-slate-700 pl-4 text-slate-400">
              {siteConfig.aboutP2}
            </p>
          </div>
        </div>
      </motion.section>
    </div>
  );
};
