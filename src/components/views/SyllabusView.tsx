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
        <div className="space-y-6">
          {/* NEP Multiple Entry and Exit Options */}
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-white/[0.08] space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white tracking-tight">
                NEP 2020 Undergraduate Multiple Entry & Exit Options
              </h3>
              <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 font-mono text-xs font-bold border border-emerald-500/20">
                FYUGP Flexible Framework
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              In accordance with NEP 2020 guidelines, undergraduate students at MDRC have flexible multiple exit options with recognized credentials and re-entry mobility through the Academic Bank of Credits (ABC):
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <strong className="text-emerald-400">1-Year Exit:</strong>
                  <span className="text-[10px] font-mono text-slate-400">40 + 4 Credits</span>
                </div>
                <div className="text-white font-semibold">Undergraduate Certificate in Science</div>
                <p className="text-[11px] text-slate-400">Foundational natural sciences, laboratory safety protocols & digital skills. Re-entry allowed within 3 years.</p>
              </div>

              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <strong className="text-blue-400">2-Year Exit:</strong>
                  <span className="text-[10px] font-mono text-slate-400">80 + 4 Credits</span>
                </div>
                <div className="text-white font-semibold">Undergraduate Diploma in Science</div>
                <p className="text-[11px] text-slate-400">Intermediate science courses, analytical lab methods & vocational internship. Re-entry allowed within 3 years.</p>
              </div>

              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <strong className="text-amber-400">3-Year Completion:</strong>
                  <span className="text-[10px] font-mono text-slate-400">120 Credits</span>
                </div>
                <div className="text-white font-semibold">B.Sc. (Honours) Degree</div>
                <p className="text-[11px] text-slate-400">Full major discipline specialization; qualifies for conventional 2-Year Master's (M.Sc.) and competitive civil service exams.</p>
              </div>

              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <strong className="text-cyan-400">4-Year Research:</strong>
                  <span className="text-[10px] font-mono text-slate-400">160 Credits (&gt; 7.0 CGPA)</span>
                </div>
                <div className="text-white font-semibold">B.Sc. (Honours with Research) Degree</div>
                <p className="text-[11px] text-slate-400">Supervised 12-credit research thesis. Direct Ph.D. admission eligibility without Master's degree under UGC regulations.</p>
              </div>
            </div>
          </div>

          {/* B.Sc. (Honours) — 3-Year Course Details ONLY */}
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-blue-500/20 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white tracking-tight">
                B.Sc. (Honours) — 3-Year Course Details
              </h3>
              <span className="px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-400 font-mono text-xs font-bold border border-blue-500/20">
                3 Years / 6 Semesters • 120 Credits
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              The standard 3-Year undergraduate degree programme delivers thorough theoretical comprehension, rigorous laboratory training, and interdisciplinary competence across six academic semesters:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.05] text-xs space-y-1">
                <span className="text-blue-400 font-semibold text-[11px]">Year 1 (Semesters I & II)</span>
                <p className="text-white font-medium">Foundations & Practicals</p>
                <p className="text-[11px] text-slate-400">Disciplinary Core (DSC), Minor Science, Ability Enhancement (AEC), and hands-on laboratory practicals (40 Credits).</p>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.05] text-xs space-y-1">
                <span className="text-blue-400 font-semibold text-[11px]">Year 2 (Semesters III & IV)</span>
                <p className="text-white font-medium">Intermediate Discipline</p>
                <p className="text-[11px] text-slate-400">Intermediate Major Core, Skill Enhancement (SEC), Value-Added Courses (VAC), and 4-credit summer internship (40 Credits).</p>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.05] text-xs space-y-1">
                <span className="text-blue-400 font-semibold text-[11px]">Year 3 (Semesters V & VI)</span>
                <p className="text-white font-medium">Specialisation & Degree</p>
                <p className="text-[11px] text-slate-400">Advanced Disciplinary Major Papers, Discipline Electives (DSE), Capstone laboratory investigation, leading to B.Sc. (Honours) Degree (40 Credits).</p>
              </div>
            </div>
            <div className="pt-2 text-xs text-slate-300 space-y-1">
              <p>• <strong>Eligibility:</strong> 10+2 (Higher Secondary) in Science Stream from a recognized council or board.</p>
              <p>• <strong>Postgraduate Progression:</strong> Direct admission eligibility for 2-Year Master of Science (M.Sc.) programmes.</p>
              <p>• <strong>Graduate Employability:</strong> Eligible for UPSC, state civil services, banking, laboratory technical officer roles, and competitive tests.</p>
            </div>
          </div>

          {/* B.Sc. (Honours with Research) — 4th Year Research & Ph.D. Details ONLY */}
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-emerald-500/30 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white tracking-tight">
                B.Sc. (Honours with Research) — 4th Year Details & Ph.D. Pathways
              </h3>
              <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 font-mono text-xs font-bold border border-emerald-500/20">
                4 Years / 8 Semesters • 160 Credits • Direct Ph.D.
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              The 4th-Year Research Stream is an advanced doctoral-preparatory programme open strictly to high-performing students completing 3 years with <strong className="text-white">&gt; 7.0 CGPA (7.5 CGPA or higher aggregate)</strong>:
            </p>
            <div className="space-y-2 pt-1 text-xs text-slate-300">
              <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/20">
                <strong className="text-emerald-300 block mb-1">Supervised Research Dissertation (12 Credits):</strong>
                Scholars carry out an original empirical research thesis under MDRC faculty scientist mentorship at the Central Instrumentation Facility (CIF).
              </div>
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                <strong className="text-cyan-300 block mb-1">Direct Ph.D. Admission Route (Under UGC FYUGP Guidelines):</strong>
                Graduates with 4-Year B.Sc. (Honours with Research) meeting prescribed CGPA criteria are <strong>directly eligible for admission into Ph.D. programmes</strong> in Indian and international universities without completing a Master's degree.
              </div>
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                <strong className="text-amber-300 block mb-1">National Fellowships & Accelerated M.Sc.:</strong>
                Eligible to sit for UGC-CSIR NET JRF fellowship exams directly; or opt for an accelerated 1-Year Master's degree (M.Sc.) if desired.
              </div>
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                <strong className="text-purple-300 block mb-1">4-Year Coursework Track (Alternative):</strong>
                Students with &le; 7.0 CGPA or choosing coursework over dissertation complete 40 credits of advanced elective coursework for the 4-Year B.Sc. (Honours) degree.
              </div>
            </div>
          </div>

          {/* 5 Disciplines Overview */}
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-white/[0.08] space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white tracking-tight">
                All 5 Undergraduate Academic Disciplines
              </h3>
              <span className="px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-400 font-mono text-xs font-bold border border-blue-500/20">
                Core Departments
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Curricular frameworks and core laboratory areas across all five participating science departments:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wide">1. Dept. of Botany</h4>
                <p className="text-xs text-white font-semibold mt-0.5">B.Sc. in Botany</p>
                <p className="text-[11px] text-slate-400 mt-1">Plant taxonomy, Himalayan flora, ethnobotany of Nagaland & conservation biology.</p>
              </div>
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <h4 className="text-xs font-bold text-blue-400 uppercase tracking-wide">2. Dept. of Chemistry</h4>
                <p className="text-xs text-white font-semibold mt-0.5">B.Sc. in Chemistry</p>
                <p className="text-[11px] text-slate-400 mt-1">Organic synthesis, materials chemistry, green chemistry, UV/FTIR spectroscopy.</p>
              </div>
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wide">3. Dept. of Mathematics</h4>
                <p className="text-xs text-white font-semibold mt-0.5">B.Sc. in Mathematics</p>
                <p className="text-[11px] text-slate-400 mt-1">Real & complex analysis, differential equations, mathematical modeling & statistics.</p>
              </div>
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wide">4. Dept. of Physics</h4>
                <p className="text-xs text-white font-semibold mt-0.5">B.Sc. in Physics</p>
                <p className="text-[11px] text-slate-400 mt-1">Solid-state ionics, energy storage materials, electrodynamics & digital electronics.</p>
              </div>
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06] sm:col-span-2">
                <h4 className="text-xs font-bold text-purple-400 uppercase tracking-wide">5. Dept. of Zoology</h4>
                <p className="text-xs text-white font-semibold mt-0.5">B.Sc. in Zoology</p>
                <p className="text-[11px] text-slate-400 mt-1">Faunal biodiversity of Northeast India, genetics, animal physiology & soil biology.</p>
              </div>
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
