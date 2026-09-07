import React from 'react';
import { useData } from '../../context/DataContext';
import { 
  ArrowLeft, 
  Send, 
  Info, 
  Clock, 
  FileCheck, 
  Mail, 
  Phone, 
  MapPin, 
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

export const HowToApplyView: React.FC = () => {
  const { navigateBack, siteConfig, setActiveView } = useData();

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
          <Send className="w-4 h-4" />
          <span>Admissions Procedure</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white mt-1">
          How to Apply
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Undergraduate application roadmap and official enrolment notification
        </p>
      </div>

      <div className="space-y-6">
        {/* CRITICAL STATUS NOTICE BOX */}
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-amber-950/40 via-slate-900/90 to-slate-900 border-2 border-amber-500/40 shadow-2xl space-y-4">
          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-2xl bg-amber-500/20 text-amber-300 border border-amber-500/30 flex-shrink-0 mt-0.5">
              <Clock className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <span className="px-2.5 py-0.5 rounded-md bg-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-wider border border-amber-500/30">
                Official Admission Status
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug">
                Admission for academic session 2026-2027 is completed.
              </h2>
              <p className="text-sm sm:text-base text-amber-200/90 font-medium leading-relaxed">
                Application process for new academic session will be updated before admission starts.
              </p>
            </div>
          </div>
        </div>

        {/* Future Application Instructions & Workflow */}
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-white/[0.08] shadow-xl space-y-6">
          <div className="flex items-center gap-2.5 pb-3 border-b border-white/[0.08]">
            <Info className="w-5 h-5 text-blue-400" />
            <h3 className="text-base sm:text-lg font-bold text-white">
              Standard Application Roadmap for Upcoming Session
            </h3>
          </div>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            When the admission notification for the upcoming academic cycle is officially notified by Nagaland University, prospective candidates will complete their application through the following standardized procedure:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-slate-950/60 border border-white/[0.06] space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-blue-400">
                <span className="w-5 h-5 rounded-full bg-blue-500/20 flex items-center justify-center text-xs">1</span>
                <span>Official Notification Release</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                The admission advertisement and online application schedule will be published on the MDRC website and the central Nagaland University portal.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/60 border border-white/[0.06] space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
                <span className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center text-xs">2</span>
                <span>Online Form Submission</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Applicants register online, choose their primary science major department (Botany, Chemistry, Mathematics, Physics, Zoology), and submit academic details.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/60 border border-white/[0.06] space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-indigo-400">
                <span className="w-5 h-5 rounded-full bg-indigo-500/20 flex items-center justify-center text-xs">3</span>
                <span>Document Scrutiny &amp; Merit List</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                A merit list based on qualifying examination (10+2) marks or CUET-UG scores, as per the criteria of the respective department, and applicable university reservation norms is compiled and displayed.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/60 border border-white/[0.06] space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-400">
                <span className="w-5 h-5 rounded-full bg-amber-500/20 flex items-center justify-center text-xs">4</span>
                <span>Seat Confirmation &amp; Fee Payment</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Shortlisted candidates verify original credentials at the MDRC campus office and secure their admission by completing payment through SBI Collect.
              </p>
            </div>
          </div>
        </div>

        {/* Documents to Prepare in Advance */}
        <div className="p-6 sm:p-7 rounded-3xl bg-slate-900/40 border border-white/[0.08] shadow-xl space-y-4">
          <div className="flex items-center gap-2 text-slate-200">
            <FileCheck className="w-5 h-5 text-emerald-400 flex-shrink-0" />
            <h3 className="text-base font-bold text-white">
              Documents to Keep Ready for Upcoming Applications
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-300">
            <div className="p-2.5 rounded-xl bg-black/20 border border-white/[0.04] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>Higher Secondary (10+2) Science Marksheet</span>
            </div>
            <div className="p-2.5 rounded-xl bg-black/20 border border-white/[0.04] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>HSLC (10th) Admit Card / Proof of Age</span>
            </div>
            <div className="p-2.5 rounded-xl bg-black/20 border border-white/[0.04] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>ST / SC / OBC-NCL / EWS / PwD Certificate</span>
            </div>
            <div className="p-2.5 rounded-xl bg-black/20 border border-white/[0.04] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>Recent Passport-Size Photographs</span>
            </div>
            <div className="p-2.5 rounded-xl bg-black/20 border border-white/[0.04] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>School / College Leaving &amp; Conduct Certificate</span>
            </div>
            <div className="p-2.5 rounded-xl bg-black/20 border border-white/[0.04] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>Migration Certificate (for non-NU/other boards)</span>
            </div>
          </div>
        </div>

        {/* Admission Helpdesk / Contact */}
        <div className="p-6 sm:p-7 rounded-3xl bg-slate-900/60 border border-blue-500/20 shadow-xl space-y-4">
          <div className="flex items-center gap-2 text-blue-300">
            <AlertCircle className="w-5 h-5 text-blue-400 flex-shrink-0" />
            <h3 className="text-base font-bold text-white">
              Admissions Helpdesk &amp; Inquiries
            </h3>
          </div>
          <p className="text-xs text-slate-300">
            For academic clarifications or advance inquiries regarding future admission cycles, please contact the Centre administrative desk:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <div className="p-3.5 rounded-2xl bg-black/30 border border-white/[0.06] space-y-1">
              <span className="text-[11px] font-bold text-slate-400 uppercase flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-blue-400" />
                Email Desk
              </span>
              <a 
                href={`mailto:${siteConfig.officialEmail}`}
                className="text-xs font-semibold text-white hover:text-blue-300 block truncate"
              >
                {siteConfig.officialEmail}
              </a>
            </div>

            <div className="p-3.5 rounded-2xl bg-black/30 border border-white/[0.06] space-y-1">
              <span className="text-[11px] font-bold text-slate-400 uppercase flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                Phone
              </span>
              <a 
                href="tel:+917047020490"
                className="text-xs font-semibold text-white hover:text-emerald-300 block transition-colors"
              >
                +91 7047020490
              </a>
            </div>

            <div className="p-3.5 rounded-2xl bg-black/30 border border-white/[0.06] space-y-1">
              <span className="text-[11px] font-bold text-slate-400 uppercase flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-rose-400" />
                Location
              </span>
              <span className="text-xs font-semibold text-white block truncate">
                MDRC, Nagaland University
              </span>
            </div>
          </div>
        </div>

        {/* Footer Navigation Buttons */}
        <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs text-slate-400">
            Explore program specifications or fee guidelines:
          </span>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveView('admission-guidelines')}
              className="px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-xs font-bold text-white border border-white/[0.1] transition-colors cursor-pointer"
            >
              Eligibility Guidelines
            </button>
            <button
              onClick={() => setActiveView('fee-structure')}
              className="px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-xs font-bold text-white border border-white/[0.1] transition-colors cursor-pointer"
            >
              Fee Structures
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
