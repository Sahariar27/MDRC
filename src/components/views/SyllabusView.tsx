import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { ArrowLeft, FileCode2, Download, BookOpen, Calendar, ChevronRight } from 'lucide-react';

export const SyllabusView: React.FC = () => {
  const { setActiveView } = useData();
  const [activeTab, setActiveTab] = useState<'syllabus' | 'programmes' | 'calendar'>('syllabus');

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
      <div className="mb-8 pb-4 border-b border-white/[0.08]">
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
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-white/[0.08] space-y-3">
            <h3 className="text-lg font-bold text-white tracking-tight">
              B.Sc. (Honours with Research) — 4-Year Academic Programme
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              An advanced 8-semester multidisciplinary track allowing undergraduate scholars to undertake authentic scientific inquiry in state-of-the-art laboratories alongside doctoral supervisors. Focuses on combining core experimental disciplines with computer modeling and indigenous technology.
            </p>
            <div className="pt-2 text-xs text-slate-400">
              <strong>Duration:</strong> 4 Academic Years (8 Semesters) • <strong>Award:</strong> Bachelor of Science with Research
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/40 border border-white/[0.08] space-y-3">
            <h3 className="text-lg font-bold text-white tracking-tight">
              B.Sc. (Honours) — 3-Year Multidisciplinary Programme
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Provides robust foundational mastery across physical, biological, and environmental sciences with laboratory training, instrumentation proficiency, and multidisciplinary core electives.
            </p>
            <div className="pt-2 text-xs text-slate-400">
              <strong>Duration:</strong> 3 Academic Years (6 Semesters) • <strong>Award:</strong> Bachelor of Science (Honours)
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
