import React from 'react';
import { useData } from '../../context/DataContext';
import { ArrowLeft, Calendar, AlertCircle } from 'lucide-react';
import { AnimatedClock } from '../AnimatedClock';

export const AcademicCalendarView: React.FC = () => {
  const { navigateBack } = useData();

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
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-semibold uppercase tracking-wider mb-2">
          <Calendar className="w-3.5 h-3.5" />
          <span>Academic Schedule</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-1">
          Academic Calendar
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-2xl leading-relaxed">
          Official timeline of academic activities, semester schedules, examination windows, and university holidays at the Multi-Disciplinary Research Centre.
        </p>
      </div>

      {/* Main Status Container */}
      <div className="p-8 sm:p-10 rounded-3xl bg-slate-900/60 border border-white/[0.08] backdrop-blur-md shadow-2xl relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center flex-shrink-0 shadow-lg shadow-orange-500/10 relative overflow-hidden">
            <AnimatedClock className="w-10 h-10 sm:w-11 sm:h-11" />
          </div>

          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-amber-500/10 text-amber-300 border border-amber-500/20 text-xs font-semibold">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>Status: Pending Notification</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Academic Calendar is yet to be updated
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
              The official Academic Calendar for the forthcoming academic session is currently being finalized by the Academic Council and University Authorities.
            </p>
          </div>
        </div>

        {/* Detailed Calendar Notes */}
        <div className="mt-8 pt-6 border-t border-white/[0.06] space-y-3">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Important Information
          </h3>
          <ul className="space-y-2 text-xs text-slate-300 leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-1.5 flex-shrink-0" />
              <span>Detailed dates for commencement of classes, mid-semester assessments, and end-semester examinations will be notified here once approved.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-1.5 flex-shrink-0" />
              <span>Institutional holidays, research colloquium dates, and semester break schedules will be published in conformity with the Nagaland University Central Calendar.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-1.5 flex-shrink-0" />
              <span>Students, research scholars, and faculty are advised to check this section regularly for the official publication.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
