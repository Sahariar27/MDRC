import React from 'react';
import { useData } from '../../context/DataContext';
import { ArrowLeft, Layers, Sparkles, Building2, SlidersHorizontal } from 'lucide-react';

export const DepartmentsView: React.FC = () => {
  const { departments, setActiveView } = useData();

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16">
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
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">
            Organisational Structure
          </span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white mt-1">
            Organisational Structure & Departments
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            MDRC encompasses 5 core science departments offering 4-Year B.Sc. programmes under the NEP FYUGP framework.
          </p>
        </div>
      </div>

      {/* Stats Header Bar */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06] mb-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white">5 Core Academic & Research Departments</h2>
            <p className="text-xs text-slate-400">Botany • Chemistry • Mathematics • Physics • Zoology</p>
          </div>
        </div>

        <div className="text-right">
          <span className="text-2xl font-black text-amber-400">{departments.length}</span>
          <span className="text-xs text-slate-400 block font-medium">Departments</span>
        </div>
      </div>

      {/* Departments Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        {departments.map((dept) => (
          <div
            key={dept.id}
            className="p-6 rounded-2xl bg-slate-900/40 border border-white/[0.08] hover:border-white/[0.14] transition-all flex flex-col justify-between shadow-lg"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="font-mono text-xs font-bold text-blue-400 px-2.5 py-1 rounded-lg bg-blue-500/10 border border-blue-500/20">
                  {dept.code}
                </span>
                <span className="text-[11px] text-slate-400 font-medium">MDRC • Nagaland University</span>
              </div>

              <h3 className="text-base sm:text-lg font-bold text-white tracking-tight mb-2">
                {dept.name}
              </h3>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                {dept.overview}
              </p>
            </div>

            <div className="pt-3 border-t border-white/[0.06]">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                Affiliated Disciplines:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {dept.disciplines.map((d, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-lg bg-white/[0.04] text-slate-300 text-xs font-medium border border-white/[0.06]"
                  >
                    {d}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
