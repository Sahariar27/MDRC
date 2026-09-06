import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { ArrowLeft, FileCode2, Download, BookOpen, Calendar, ChevronRight } from 'lucide-react';

export const SyllabusView: React.FC = () => {
  const { setActiveView, siteConfig } = useData();
  const [activeTab, setActiveTab] = useState<'syllabus' | 'programmes' | 'calendar'>('syllabus');

  const syllabusPortalUrl = siteConfig?.syllabusUrl || 'https://nagalanduniversity.ac.in/links/page/dynp-nep-fyugp-syllabus';

  const syllabusDocs = [
    {
      title: "B.Sc. (Honours with Research) — Multidisciplinary Science Framework",
      code: "MDRC-SYL-BSC-R-2026",
      semesters: "Semesters I to VIII (4-Year NEP Compliant Curriculum)",
      disciplines: "Biological Sciences, Chemical Sciences, Physical Sciences, Environmental Informatics",
      fileName: "MDRC_BSc_Honours_Research_Syllabus_2026.pdf"
    },
    {
      title: "B.Sc. (Honours) — Core Academic Multidisciplinary Curriculum",
      code: "MDRC-SYL-BSC-H-2026",
      semesters: "Semesters I to VI (3-Year Degree Track)",
      disciplines: "Interdisciplinary Natural Sciences & Computational Methods",
      fileName: "MDRC_BSc_Honours_Core_Syllabus.pdf"
    },
    {
      title: "Interdisciplinary Research Methodology & Laboratory Safety Manual",
      code: "MDRC-RM-601",
      semesters: "Postgraduate & Research Scholar Foundation Course",
      disciplines: "Research Ethics, Bio-safety, Analytical Instrumentation, Scientific Computing",
      fileName: "MDRC_Research_Methodology_Syllabus.pdf"
    }
  ];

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
      <div className="mb-6 pb-4 border-b border-white/[0.08]">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">
            Academics & Curricula
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
          <span className="text-xs text-slate-400 font-medium">NEP-Compliant Structure</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
          Academic Structure & Syllabus
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">
          Approved curriculum schemes, semester frameworks, and detailed syllabi for undergraduate and research programmes at MDRC, Nagaland University.
        </p>
      </div>

      {/* Official Nagaland University Syllabus Redirect Banner */}
      <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-slate-900/60 to-blue-950/40 border border-emerald-500/30 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
        <div className="space-y-1 text-center sm:text-left">
          <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider block">
            Official University Repository
          </span>
          <h2 className="text-base sm:text-lg font-bold text-white">
            Nagaland University NEP FYUGP Syllabus Portal
          </h2>
          <p className="text-xs text-slate-300 max-w-xl">
            Click below to access the centralized Nagaland University curriculum repository for all four-year undergraduate disciplines and semester breakdowns.
          </p>
        </div>
        <a
          href={syllabusPortalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold tracking-wide transition-all shadow-lg shadow-emerald-600/30 whitespace-nowrap flex items-center gap-2"
        >
          <span>Open Syllabus Portal</span>
          <Download className="w-4 h-4" />
        </a>
      </div>

      {/* Segmented Tab Switcher */}
      <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-white/[0.03] border border-white/[0.06] mb-8 overflow-x-auto">
        <button
          onClick={() => setActiveTab('syllabus')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wide whitespace-nowrap transition-all cursor-pointer ${
            activeTab === 'syllabus'
              ? 'bg-emerald-600/30 text-emerald-200 border border-emerald-500/30 shadow-sm'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Syllabus Documents
        </button>
        <button
          onClick={() => setActiveTab('programmes')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wide whitespace-nowrap transition-all cursor-pointer ${
            activeTab === 'programmes'
              ? 'bg-emerald-600/30 text-emerald-200 border border-emerald-500/30 shadow-sm'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Undergraduate Programmes
        </button>
        <button
          onClick={() => setActiveTab('calendar')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wide whitespace-nowrap transition-all cursor-pointer ${
            activeTab === 'calendar'
              ? 'bg-emerald-600/30 text-emerald-200 border border-emerald-500/30 shadow-sm'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Academic Calendar
        </button>
      </div>

      {/* Tab: Syllabus Documents */}
      {activeTab === 'syllabus' && (
        <div className="space-y-4">
          {syllabusDocs.map((doc, idx) => (
            <div
              key={idx}
              className="p-5 sm:p-6 rounded-2xl bg-slate-900/40 border border-white/[0.08] hover:border-white/[0.14] transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg"
            >
              <div className="space-y-1.5 flex-1 pr-2">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[11px] font-bold">
                    {doc.code}
                  </span>
                  <span className="text-xs text-slate-400 font-medium">
                    {doc.semesters}
                  </span>
                </div>
                <h3 className="text-base font-bold text-white tracking-tight">
                  {doc.title}
                </h3>
                <p className="text-xs text-slate-400">
                  Disciplines Covered: {doc.disciplines}
                </p>
              </div>

              <button
                onClick={() => {
                  alert(`Downloading official syllabus document: ${doc.fileName}`);
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] active:bg-white/[0.15] border border-white/10 text-xs font-semibold text-slate-200 transition-all cursor-pointer flex-shrink-0"
              >
                <Download className="w-4 h-4 text-emerald-400" />
                <span>Download PDF</span>
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Tab: Programmes */}
      {activeTab === 'programmes' && (
        <div className="space-y-5">
          {/* 5 Disciplines */}
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-white/[0.08] space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white tracking-tight">
                4-Year B.Sc. Programmes in All 5 Available Disciplines
              </h3>
              <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 font-mono text-xs font-bold border border-emerald-500/20">
                NEP FYUGP
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              MDRC offers four-year undergraduate programmes structured across five core science departments:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wide">1. Dept. of Botany</h4>
                <p className="text-xs text-white font-semibold mt-0.5">4-Year B.Sc. in Botany</p>
                <p className="text-[11px] text-slate-400 mt-1">Plant taxonomy, floristics, ethnobotany & ecology</p>
              </div>
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <h4 className="text-xs font-bold text-blue-400 uppercase tracking-wide">2. Dept. of Chemistry</h4>
                <p className="text-xs text-white font-semibold mt-0.5">4-Year B.Sc. in Chemistry</p>
                <p className="text-[11px] text-slate-400 mt-1">Organic synthesis, materials, green chemistry & analytical methods</p>
              </div>
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wide">3. Dept. of Mathematics</h4>
                <p className="text-xs text-white font-semibold mt-0.5">4-Year B.Sc. in Mathematics</p>
                <p className="text-[11px] text-slate-400 mt-1">Differential equations, mathematical modelling & computational methods</p>
              </div>
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wide">4. Dept. of Physics</h4>
                <p className="text-xs text-white font-semibold mt-0.5">4-Year B.Sc. in Physics</p>
                <p className="text-[11px] text-slate-400 mt-1">Solid state ionics, energy storage, materials science & electronics</p>
              </div>
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06] sm:col-span-2">
                <h4 className="text-xs font-bold text-purple-400 uppercase tracking-wide">5. Dept. of Zoology</h4>
                <p className="text-xs text-white font-semibold mt-0.5">4-Year B.Sc. in Zoology</p>
                <p className="text-[11px] text-slate-400 mt-1">Animal physiology, faunal biodiversity of Nagaland, genetics & soil ecology</p>
              </div>
            </div>
          </div>

          {/* B.Sc. (Honours) NEP Multiple Entry and Exit */}
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-white/[0.08] space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white tracking-tight">
                B.Sc. (Honours) — 3-Year Course with Multiple Entry & Exit Options
              </h3>
              <span className="px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-400 font-mono text-xs font-bold border border-blue-500/20">
                3-Year / 6 Semesters
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              In accordance with NEP 2020 guidelines, students benefit from flexible multiple entry and exit points throughout their study:
            </p>
            <div className="space-y-2 pt-1">
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.05] text-xs">
                <strong className="text-emerald-400">Exit after 1st Year (2 Semesters):</strong> Award of <span className="text-white font-semibold">Undergraduate Certificate in Science</span> (min. 40 credits + 4-credit summer internship).
              </div>
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.05] text-xs">
                <strong className="text-blue-400">Exit after 2nd Year (4 Semesters):</strong> Award of <span className="text-white font-semibold">Undergraduate Diploma in Science</span> (min. 80 credits + 4-credit summer internship).
              </div>
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.05] text-xs">
                <strong className="text-amber-400">Completion after 3 Years (6 Semesters):</strong> Award of <span className="text-white font-semibold">B.Sc. (Honours) Degree</span> in the major discipline (min. 120 credits).
              </div>
            </div>
            <p className="text-[11px] text-slate-400">
              *Students who exit can re-enter within the university-stipulated duration using credits banked in the Academic Bank of Credits (ABC).
            </p>
          </div>

          {/* B.Sc. (Honours with Research) */}
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-emerald-500/20 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white tracking-tight">
                B.Sc. (Honours with Research) — 4th Year Research Eligibility (&gt; 7 CGPA)
              </h3>
              <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 font-mono text-xs font-bold border border-emerald-500/20">
                4-Year / 8 Semesters
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              After completing 3 years (6 semesters) of the undergraduate course, students securing <strong className="text-white">more than 7.0 CGPA (7.5 CGPA or higher aggregate)</strong> are eligible to enter the Research Stream in their 4th Year (Semesters VII & VIII).
            </p>
            <div className="space-y-2 pt-1 text-xs text-slate-300">
              <p>• <strong>Research Project / Dissertation:</strong> Scholars complete a supervised research thesis (12 credits) under faculty mentorship at MDRC's specialized laboratories.</p>
              <p>• <strong>Award of Degree:</strong> Successful completion leads to the award of the degree <strong className="text-emerald-300">B.Sc. (Honours with Research)</strong> with 160 total credits.</p>
              <p>• <strong>Direct Ph.D. Pathway:</strong> Graduates with 4-Year B.Sc. (Honours with Research) meet UGC criteria for direct entry into Ph.D. programmes without completing a Master's degree.</p>
              <p>• <strong>Coursework Stream:</strong> Students with &le; 7 CGPA or opting not to do research complete advanced disciplinary coursework to graduate with a 4-year B.Sc. (Honours) degree.</p>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Academic Calendar */}
      {activeTab === 'calendar' && (
        <div className="p-6 rounded-2xl bg-slate-900/40 border border-white/[0.08] space-y-4">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-emerald-400" />
            <h3 className="text-base font-bold text-white">Academic Schedule 2026–2027</h3>
          </div>
          <p className="text-xs text-slate-300">
            Admissions, semester commencement, mid-term examinations, and laboratory assessment schedules adhere strictly to the Nagaland University Central Academic Almanac.
          </p>
          <div className="pt-2">
            <button
              onClick={() => {
                alert('Academic Calendar PDF: Official notification published on the home bulletin.');
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/10 text-xs font-semibold text-slate-200 transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-emerald-400" />
              <span>Download Academic Calendar 2026–27 (PDF)</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
