import React from 'react';
import { useData } from '../../context/DataContext';
import { Mail, Phone, ArrowLeft, User, ShieldCheck, SlidersHorizontal } from 'lucide-react';

export const CoordinatorView: React.FC = () => {
  const { coordinator, setActiveView } = useData();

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
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/[0.08]">
        <div>
          <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">
            Leadership & Coordination
          </span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white mt-1">
            Coordinator, MDRC
          </h1>
        </div>

        <button
          onClick={() => setActiveView('admin')}
          className="text-xs text-slate-400 hover:text-blue-300 transition-colors flex items-center gap-1.5 font-medium px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.06]"
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-blue-400" />
          <span>Edit in CMS</span>
        </button>
      </div>

      {/* Coordinator Profile Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/50 border border-white/[0.09] backdrop-blur-xl shadow-2xl flex flex-col md:flex-row items-center md:items-start gap-8">
        {/* Photo Container */}
        <div className="w-44 h-52 sm:w-52 sm:h-60 rounded-2xl bg-slate-950/80 border border-white/10 overflow-hidden flex-shrink-0 relative shadow-inner flex flex-col items-center justify-center text-slate-500">
          {coordinator.photoUrl ? (
            <img
              src={coordinator.photoUrl}
              alt={coordinator.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="flex flex-col items-center justify-center p-4 text-center">
              <div className="w-16 h-16 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-slate-400 mb-2">
                <User className="w-8 h-8" />
              </div>
              <span className="text-xs text-slate-400 font-medium">Official Photograph</span>
              <span className="text-[10px] text-slate-400 mt-1">Managed via CMS</span>
            </div>
          )}
        </div>

        {/* Details Container */}
        <div className="flex-1 space-y-4 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
            <span>Designated Head of Centre</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            {coordinator.name}
          </h2>

          <p className="text-sm font-semibold text-emerald-400 tracking-wide">
            {coordinator.designation}
          </p>

          <div className="pt-2 text-sm text-slate-300 leading-relaxed max-w-xl">
            <p className="p-4 rounded-2xl bg-white/[0.025] border border-white/[0.05]">
              {coordinator.shortIntroduction}
            </p>
          </div>

          {/* Official Contacts */}
          <div className="pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row items-center md:items-start gap-4 text-xs text-slate-300">
            {coordinator.email && (
              <a
                href={`mailto:${coordinator.email}`}
                className="flex items-center gap-2 p-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.06] transition-colors"
              >
                <Mail className="w-4 h-4 text-blue-400" />
                <span>{coordinator.email}</span>
              </a>
            )}

            {coordinator.contact && (
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <Phone className="w-4 h-4 text-emerald-400" />
                <span>{coordinator.contact}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
