import React from 'react';
import { useData } from '../../context/DataContext';
import { 
  ArrowLeft, 
  CheckCircle2, 
  GraduationCap, 
  FileText, 
  HelpCircle,
  AlertCircle
} from 'lucide-react';

export const AdmissionGuidelinesView: React.FC = () => {
  const { navigateBack, setActiveView } = useData();

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16">
      {/* Back Button */}
      <button
        onClick={navigateBack}
        className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white mb-6 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Home</span>
      </button>

      {/* Page Header */}
      <div className="mb-8 pb-4 border-b border-white/[0.08]">
        <div className="flex items-center gap-2 text-xs font-bold text-rose-400 uppercase tracking-widest">
          <GraduationCap className="w-4 h-4" />
          <span>Admissions 2026–2027</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white mt-1">
          Admission Guidelines &amp; Eligibility
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Prescribed minimum qualifications and eligibility criteria for 4-Year B.Sc. Undergraduate Programmes at MDRC
        </p>
      </div>

      {/* Core Eligibility Criteria Section */}
      <div className="space-y-6">
        {/* Primary Criteria Cards */}
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-rose-500/30 shadow-2xl space-y-6 relative overflow-hidden">
          <div className="flex items-center gap-3 pb-4 border-b border-white/[0.08]">
            <div className="p-2.5 rounded-2xl bg-rose-500/10 text-rose-400 border border-rose-500/20">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-rose-400 uppercase tracking-wider block">
                Primary Requirements
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                Academic Eligibility Criteria
              </h2>
            </div>
          </div>

          <div className="space-y-4">
            {/* Criterion 1 */}
            <div className="p-5 rounded-2xl bg-slate-950/70 border border-white/[0.08] space-y-2">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>Criterion 1: Minimum Aggregate Marks</span>
              </div>
              <p className="text-base sm:text-lg text-white font-semibold leading-relaxed">
                Have secured <span className="text-emerald-400 font-black">60% or more marks</span> in their Higher Secondary Education (10+2), ( <span className="text-amber-400 font-black">55% for ST/SC</span> )
              </p>
              <p className="text-xs text-slate-400 leading-relaxed">
                Candidates must have completed their 10+2 / Higher Secondary examination in the Science stream with aggregate scores meeting the above threshold from an accredited board.
              </p>
            </div>

            {/* OR Separator */}
            <div className="flex items-center justify-center gap-4 py-1">
              <div className="h-px bg-white/[0.1] flex-1" />
              <span className="px-4 py-1 rounded-full bg-white/[0.06] border border-white/[0.12] text-xs font-black text-slate-300 uppercase tracking-widest">
                OR
              </span>
              <div className="h-px bg-white/[0.1] flex-1" />
            </div>

            {/* Criterion 2 */}
            <div className="p-5 rounded-2xl bg-slate-950/70 border border-white/[0.08] space-y-2">
              <div className="flex items-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-blue-400" />
                <span>Criterion 2: Appearing / Result Awaited Candidates</span>
              </div>
              <p className="text-base sm:text-lg text-white font-semibold leading-relaxed">
                Be appearing for their Higher Secondary Examination (10+2) from a recognized board such as <span className="text-blue-300 font-bold">CBSE</span>, <span className="text-blue-300 font-bold">BSEB</span>, <span className="text-blue-300 font-bold">AHSEC</span>, <span className="text-blue-300 font-bold">ICSE</span>, or any other recognized State/National Board.
              </p>
              <p className="text-xs text-slate-400 leading-relaxed">
                Students currently writing or awaiting final examination results of their 10+2 Science stream are eligible to apply provisionally, subject to fulfilling the minimum percentage criteria at the time of final admission verification.
              </p>
            </div>

            {/* Merit-Based Selection */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-rose-950/40 via-slate-950/70 to-slate-950/70 border border-rose-500/30 space-y-2">
              <div className="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-rose-400" />
                <span>Merit Basis &amp; Selection Mode</span>
              </div>
              <p className="text-base sm:text-lg text-white font-semibold leading-relaxed">
                Admissions will be granted strictly on a merit basis, determined either by performance in the 10+2 examination or CUET-UG scores, as per the criteria of the respective department.
              </p>
            </div>
          </div>
        </div>

        {/* Additional Essential Requirements */}
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/40 border border-white/[0.08] shadow-xl space-y-5">
          <div className="flex items-center gap-3 pb-3 border-b border-white/[0.08]">
            <div className="p-2.5 rounded-2xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-blue-400 uppercase tracking-wider block">
                Subject &amp; Stream Specifics
              </span>
              <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                Discipline-Wise Subject Requirements
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-black/20 border border-white/[0.06] space-y-1.5">
              <span className="text-xs font-bold text-emerald-400 block">
                Life Sciences (Botany &amp; Zoology)
              </span>
              <p className="text-xs text-slate-300 leading-relaxed">
                Must have passed 10+2 with Biology (or Biotechnology), Chemistry, and Physics as core subjects.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-black/20 border border-white/[0.06] space-y-1.5">
              <span className="text-xs font-bold text-indigo-400 block">
                Chemical Sciences (Chemistry)
              </span>
              <p className="text-xs text-slate-300 leading-relaxed">
                Must have passed 10+2 with Chemistry, Physics, and either Mathematics or Biology.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-black/20 border border-white/[0.06] space-y-1.5">
              <span className="text-xs font-bold text-cyan-400 block">
                Physical Sciences (Physics)
              </span>
              <p className="text-xs text-slate-300 leading-relaxed">
                Must have passed 10+2 with Physics and Mathematics as mandatory subjects along with Chemistry.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-black/20 border border-white/[0.06] space-y-1.5">
              <span className="text-xs font-bold text-amber-400 block">
                Mathematical Sciences (Mathematics)
              </span>
              <p className="text-xs text-slate-300 leading-relaxed">
                Must have passed 10+2 with Mathematics as a compulsory subject with satisfactory marks.
              </p>
            </div>
          </div>
        </div>

        {/* Verification & Reservation Policies */}
        <div className="p-6 sm:p-7 rounded-3xl bg-slate-900/40 border border-white/[0.08] shadow-xl space-y-4">
          <div className="flex items-center gap-2.5 text-slate-200">
            <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0" />
            <h3 className="text-base font-bold text-white">
              Reservation &amp; Document Verification Notice
            </h3>
          </div>
          <ul className="space-y-2.5 text-xs text-slate-300 leading-relaxed pl-1">
            <li className="flex items-start gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 flex-shrink-0" />
              <span><strong>Reservation Norms:</strong> Statutory reservations for ST, SC, OBC (Non-Creamy Layer), EWS, and Persons with Disabilities (PwD) are strictly administered as per Government of India and Nagaland University Central Admission Statutes.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 flex-shrink-0" />
              <span><strong>Mandatory Certificates:</strong> Candidates claiming reservation benefits must upload and submit valid certificates issued by competent government authorities.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 flex-shrink-0" />
              <span><strong>Original Verification:</strong> Provisional admissions are formalized strictly upon physical scrutiny of original marksheets, pass certificates, admit cards, and transfer/migration clearances.</span>
            </li>
          </ul>
        </div>

        {/* Quick Links Footer */}
        <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <HelpCircle className="w-4 h-4 text-slate-400" />
            <span>Have questions regarding seat intake or fees?</span>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <button
              onClick={() => setActiveView('seat-matrix')}
              className="px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-xs font-bold text-white border border-white/[0.1] transition-colors cursor-pointer"
            >
              View Seat Matrix
            </button>
            <button
              onClick={() => setActiveView('fee-structure')}
              className="px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-xs font-bold text-white border border-white/[0.1] transition-colors cursor-pointer"
            >
              View Fee Structure
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
