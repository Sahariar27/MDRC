import React from 'react';
import { useData } from '../../context/DataContext';
import { 
  ArrowLeft, 
  GraduationCap, 
  Award, 
  BookOpen, 
  CheckCircle2, 
  Layers, 
  Clock, 
  Compass,
  ExternalLink
} from 'lucide-react';

export const VisionMissionView: React.FC = () => {
  const { setActiveView, siteConfig } = useData();

  const nepExitOptions = [
    {
      year: 'Year 1',
      semesters: 'Semesters I & II',
      award: 'Undergraduate Certificate in Science',
      credits: '40 Credits + 4-credit summer vocational internship',
      color: 'emerald',
      badge: '1-Year Exit Option',
      summary: 'Basic foundational science, laboratory safety, digital skills & core scientific reporting.',
      reentry: 'Re-entry permitted within 3 years into Year 2 (Semester III) via Academic Bank of Credits (ABC).'
    },
    {
      year: 'Year 2',
      semesters: 'Semesters III & IV',
      award: 'Undergraduate Diploma in Science',
      credits: '80 Credits + 4-credit summer internship / industrial training',
      color: 'blue',
      badge: '2-Year Exit Option',
      summary: 'Intermediate disciplinary scientific concepts, practical analytical methods & specialized electives.',
      reentry: 'Re-entry permitted within 3 years into Year 3 (Semester V) with credit transfer.'
    },
    {
      year: 'Year 3',
      semesters: 'Semesters V & VI',
      award: 'B.Sc. (Honours) Degree',
      credits: '120 Total Credits (6 Semesters)',
      color: 'amber',
      badge: '3-Year Degree Completion / Exit Option',
      summary: 'Full major specialization, minor science disciplines, advanced laboratory investigations & employability.',
      reentry: 'Standard Bachelor Degree. Qualifies for conventional 2-Year Master (M.Sc.) and national competitive examinations.'
    },
    {
      year: 'Year 4',
      semesters: 'Semesters VII & VIII',
      award: 'B.Sc. (Honours with Research) Degree',
      credits: '160 Total Credits (> 7.0 CGPA required)',
      color: 'cyan',
      badge: '4-Year Research Track Completion',
      summary: 'Supervised Research Thesis / Dissertation (12 credits), Central Instrumentation Facility access & oral defense.',
      reentry: 'Direct eligibility for Ph.D. programmes under UGC regulations without requiring a Master degree, or 1-Year M.Sc.'
    },
    {
      year: 'Year 4 (Coursework Track)',
      semesters: 'Semesters VII & VIII',
      award: '4-Year B.Sc. (Honours) Degree (Coursework)',
      credits: '160 Total Credits',
      color: 'indigo',
      badge: '4-Year Coursework Completion',
      summary: 'Advanced disciplinary elective papers, professional skill courses & specialized industry-oriented laboratory work.',
      reentry: 'Advanced 4-Year Bachelor Degree; qualifies for 1-Year Master (M.Sc.) degree.'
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
        className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white mb-6 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Home</span>
      </button>

      {/* Header Banner */}
      <div className="p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-slate-900/90 via-slate-900/60 to-emerald-950/40 border border-white/10 shadow-2xl backdrop-blur-xl mb-8 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
          <GraduationCap className="w-3.5 h-3.5" />
          <span>NEP 2020 Academic Framework</span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
          NEP Exit Options (1 to 4 Years)
        </h1>

        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl">
          Multiple Entry and Exit Options for Undergraduate Science Programmes under the National Education Policy (NEP 2020) at Multidisciplinary Research Centre (MDRC), Nagaland University.
        </p>
      </div>

      {/* NEP Exit Options (1 to 4 Years) List */}
      <div className="space-y-4">
        {nepExitOptions.map((opt, idx) => (
          <div
            key={idx}
            className="p-5 sm:p-7 rounded-2xl bg-slate-900/60 border border-white/[0.08] hover:border-white/20 transition-all shadow-lg backdrop-blur-sm space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/[0.06]">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm ${
                  opt.color === 'emerald' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                  opt.color === 'blue' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' :
                  opt.color === 'amber' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' :
                  opt.color === 'cyan' ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' :
                  'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30'
                }`}>
                  0{idx + 1}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
                      {opt.award}
                    </h2>
                  </div>
                  <div className="text-xs text-slate-400 font-mono mt-0.5">
                    {opt.year} • {opt.semesters}
                  </div>
                </div>
              </div>

              <span className={`self-start sm:self-auto px-3 py-1 rounded-full text-xs font-semibold tracking-wide border ${
                opt.color === 'emerald' ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30' :
                opt.color === 'blue' ? 'bg-blue-500/10 text-blue-300 border-blue-500/30' :
                opt.color === 'amber' ? 'bg-amber-500/10 text-amber-300 border-amber-500/30' :
                opt.color === 'cyan' ? 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30' :
                'bg-indigo-500/10 text-indigo-300 border-indigo-500/30'
              }`}>
                {opt.badge}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-3.5 rounded-xl bg-black/40 border border-white/[0.04] space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Credit Requirement
                </span>
                <span className="font-semibold text-slate-200 block">
                  {opt.credits}
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-black/40 border border-white/[0.04] space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Curricular & Practical Scope
                </span>
                <span className="text-slate-300 block leading-relaxed">
                  {opt.summary}
                </span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-white">Progression / Re-entry Pathway: </span>
                {opt.reentry}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Navigation Button */}
      <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
        <a
          href={siteConfig?.syllabusUrl || 'https://nagalanduniversity.ac.in/links/page/dynp-nep-fyugp-syllabus'}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-semibold text-slate-200 hover:text-white transition-all"
        >
          <span>Official University FYUGP Syllabus Portal</span>
          <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
        </a>

        <button
          onClick={() => {
            setActiveView('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white transition-all cursor-pointer"
        >
          Return to Home
        </button>
      </div>
    </div>
  );
};
