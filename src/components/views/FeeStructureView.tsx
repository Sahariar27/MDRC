import React from 'react';
import { useData } from '../../context/DataContext';
import { 
  ArrowLeft, 
  CreditCard, 
  ExternalLink, 
  Receipt, 
  Home, 
  AlertCircle,
  Sparkles
} from 'lucide-react';

export const FeeStructureView: React.FC = () => {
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
        <div>
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest flex items-center gap-1.5">
            <Receipt className="w-4 h-4" />
            <span>Official Institutional Schedule</span>
          </span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white mt-1">
            Fee Structures
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            FEE STRUCTURE FOR 4 YEAR B.SC. PROGRAMMES
          </p>
        </div>
      </div>

      <div className="space-y-8">
        {/* SECTION 1: FEE STRUCTURE FOR 4 YEAR B.SC. PROGRAMMES */}
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/70 border border-white/[0.08] shadow-2xl space-y-6">
          <div className="pb-4 border-b border-white/[0.08]">
            <h2 className="text-lg sm:text-xl font-black text-white tracking-tight uppercase">
              FEE STRUCTURE FOR 4 YEAR B.SC. PROGRAMMES
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Semester-wise academic and departmental fee breakdown
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/[0.1] bg-slate-950/80">
                  <th className="py-3 px-3.5 text-xs font-bold text-slate-400 uppercase tracking-wider w-16 text-center">
                    Sl. No.
                  </th>
                  <th className="py-3 px-3.5 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Particulars
                  </th>
                  <th className="py-3 px-3.5 text-xs font-bold text-slate-400 uppercase tracking-wider text-right w-36">
                    1st Semester
                  </th>
                  <th className="py-3 px-3.5 text-xs font-bold text-slate-400 uppercase tracking-wider text-right w-36">
                    Subsequent
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-xs sm:text-sm text-slate-200">
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-3.5 text-center font-mono text-slate-400">1</td>
                  <td className="py-3 px-3.5 font-medium text-white">Admission fee</td>
                  <td className="py-3 px-3.5 text-right font-mono">₹1,000</td>
                  <td className="py-3 px-3.5 text-right font-mono text-slate-400">–</td>
                </tr>

                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-3.5 text-center font-mono text-slate-400">2</td>
                  <td className="py-3 px-3.5 font-medium text-white">Registration fee**</td>
                  <td className="py-3 px-3.5 text-right font-mono">₹500</td>
                  <td className="py-3 px-3.5 text-right font-mono text-slate-400">–</td>
                </tr>

                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-3.5 text-center font-mono text-slate-400">3</td>
                  <td className="py-3 px-3.5 font-medium text-white">Tuition fee</td>
                  <td className="py-3 px-3.5 text-right font-mono">₹1,000</td>
                  <td className="py-3 px-3.5 text-right font-mono">₹1,000</td>
                </tr>

                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-3.5 text-center font-mono text-slate-400">4</td>
                  <td className="py-3 px-3.5 font-medium text-white">Laboratory fee (as applicable)*</td>
                  <td className="py-3 px-3.5 text-right font-mono">₹1,000</td>
                  <td className="py-3 px-3.5 text-right font-mono">₹1,000</td>
                </tr>

                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-3.5 text-center font-mono text-slate-400">5</td>
                  <td className="py-3 px-3.5 font-medium text-white">Library fee</td>
                  <td className="py-3 px-3.5 text-right font-mono">₹450</td>
                  <td className="py-3 px-3.5 text-right font-mono">₹450</td>
                </tr>

                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-3.5 text-center font-mono text-slate-400">6</td>
                  <td className="py-3 px-3.5 font-medium text-white">Library Caution Money (Refundable)</td>
                  <td className="py-3 px-3.5 text-right font-mono">₹600</td>
                  <td className="py-3 px-3.5 text-right font-mono text-slate-400">–</td>
                </tr>

                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-3.5 text-center font-mono text-slate-400">7</td>
                  <td className="py-3 px-3.5 font-medium text-white">Sport fee</td>
                  <td className="py-3 px-3.5 text-right font-mono">₹200</td>
                  <td className="py-3 px-3.5 text-right font-mono">₹200</td>
                </tr>

                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-3.5 text-center font-mono text-slate-400">8</td>
                  <td className="py-3 px-3.5 font-medium text-white">Medical fee</td>
                  <td className="py-3 px-3.5 text-right font-mono">₹150</td>
                  <td className="py-3 px-3.5 text-right font-mono">₹150</td>
                </tr>

                {/* Examination Fee Parent and Sub-items */}
                <tr className="hover:bg-white/[0.02] transition-colors bg-white/[0.01]">
                  <td className="py-3 px-3.5 text-center font-mono text-slate-400">9</td>
                  <td colSpan={3} className="py-3 px-3.5 font-semibold text-white">
                    Examination fee
                  </td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors pl-4">
                  <td></td>
                  <td className="py-2.5 px-3.5 pl-8 text-slate-300">
                    e. Courses with practical*
                  </td>
                  <td className="py-2.5 px-3.5 text-right font-mono">₹1,200</td>
                  <td className="py-2.5 px-3.5 text-right font-mono">₹1,200</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td></td>
                  <td className="py-2.5 px-3.5 pl-8 text-slate-300">
                    f. Courses without practical
                  </td>
                  <td className="py-2.5 px-3.5 text-right font-mono text-slate-400">₹900</td>
                  <td className="py-2.5 px-3.5 text-right font-mono text-slate-400">₹900</td>
                </tr>

                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-3.5 text-center font-mono text-slate-400">10</td>
                  <td className="py-3 px-3.5 font-medium text-white">Students’ activity fee</td>
                  <td className="py-3 px-3.5 text-right font-mono">₹250</td>
                  <td className="py-3 px-3.5 text-right font-mono">₹250</td>
                </tr>

                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-3.5 text-center font-mono text-slate-400">11</td>
                  <td className="py-3 px-3.5 font-medium text-white">Annual magazine fee</td>
                  <td className="py-3 px-3.5 text-right font-mono">₹150</td>
                  <td className="py-3 px-3.5 text-right font-mono">₹150</td>
                </tr>

                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-3.5 text-center font-mono text-slate-400">12</td>
                  <td className="py-3 px-3.5 font-medium text-white">Students’ aid fund</td>
                  <td className="py-3 px-3.5 text-right font-mono">₹250</td>
                  <td className="py-3 px-3.5 text-right font-mono">₹250</td>
                </tr>

                {/* Department Caution Money */}
                <tr className="hover:bg-white/[0.02] transition-colors bg-white/[0.01]">
                  <td className="py-3 px-3.5 text-center font-mono text-slate-400">13</td>
                  <td colSpan={3} className="py-3 px-3.5 font-semibold text-white">
                    Department Caution Money (Refundable)
                  </td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td></td>
                  <td className="py-2.5 px-3.5 pl-8 text-slate-300">
                    e. Courses with practical*
                  </td>
                  <td className="py-2.5 px-3.5 text-right font-mono">₹1,000</td>
                  <td className="py-2.5 px-3.5 text-right font-mono text-slate-400">–</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td></td>
                  <td className="py-2.5 px-3.5 pl-8 text-slate-300">
                    f. Courses without practical
                  </td>
                  <td className="py-2.5 px-3.5 text-right font-mono text-slate-400">₹650</td>
                  <td className="py-2.5 px-3.5 text-right font-mono text-slate-400">–</td>
                </tr>

                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-3.5 text-center font-mono text-slate-400">14</td>
                  <td className="py-3 px-3.5 font-medium text-white">University Development Fund</td>
                  <td className="py-3 px-3.5 text-right font-mono">₹500</td>
                  <td className="py-3 px-3.5 text-right font-mono text-slate-400">–</td>
                </tr>

                {/* TOTAL ROW */}
                <tr className="bg-gradient-to-r from-amber-500/10 via-amber-500/20 to-amber-500/10 font-bold border-t-2 border-amber-500/40 text-amber-200">
                  <td colSpan={2} className="py-4 px-3.5 text-white uppercase tracking-wider font-extrabold text-sm">
                    TOTAL
                  </td>
                  <td className="py-4 px-3.5 text-right font-mono font-black text-white text-sm sm:text-base">
                    ₹8,250* / ₹6,600
                  </td>
                  <td className="py-4 px-3.5 text-right font-mono font-black text-white text-sm sm:text-base">
                    ₹4,650* / ₹3,350
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Notes & Regulatory Guidelines */}
          <div className="pt-5 border-t border-white/[0.08] space-y-3">
            <div className="flex items-center gap-2 text-slate-200">
              <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0" />
              <h3 className="text-base font-bold text-white">
                Notes &amp; Regulatory Guidelines
              </h3>
            </div>
            <div className="space-y-3 text-xs text-slate-300 pl-1 leading-relaxed">
              <div className="space-y-1">
                <span className="font-mono text-amber-400 font-bold block text-sm">*</span>
                <p>
                  <strong>*Students in Sciences etc. having Lab and Practical:</strong> Applicable to all undergraduate students enrolled in experimental science programmes (Botany, Chemistry, Physics, Zoology).
                </p>
              </div>
              <div className="space-y-1">
                <span className="font-mono text-amber-400 font-bold block text-sm">**</span>
                <p>
                  <strong>** Only for migrated students from other University:</strong> Registration fee applies strictly to candidates transferring or migrating from other universities/boards into Nagaland University.
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-slate-400">
              <span>Reference: MDRC Information Brochure 2026–2027, Nagaland University</span>
              <span className="font-mono text-slate-500">Subject to periodic revision by Central Finance Committee</span>
            </div>
          </div>
        </div>

        {/* SECTION 2: FOR HOSTELLERS */}
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/70 border border-white/[0.08] shadow-2xl space-y-6">
          <div className="flex items-center gap-3 pb-3 border-b border-white/[0.08]">
            <div className="p-2.5 rounded-2xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <Home className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-black text-white tracking-tight uppercase">
                FOR HOSTELLERS
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Residential hostel accommodation, mess &amp; caution deposit schedule
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/[0.1] bg-slate-950/80">
                  <th className="py-3 px-3.5 text-xs font-bold text-slate-400 uppercase tracking-wider w-16 text-center">
                    Sl. No.
                  </th>
                  <th className="py-3 px-3.5 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Particulars
                  </th>
                  <th className="py-3 px-3.5 text-xs font-bold text-slate-400 uppercase tracking-wider text-right w-36">
                    1st Semester
                  </th>
                  <th className="py-3 px-3.5 text-xs font-bold text-slate-400 uppercase tracking-wider text-right w-36">
                    Subsequent
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-xs sm:text-sm text-slate-200">
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-3.5 text-center font-mono text-slate-400">15</td>
                  <td className="py-3 px-3.5 font-medium text-white">Hostel admission</td>
                  <td className="py-3 px-3.5 text-right font-mono">₹1,000</td>
                  <td className="py-3 px-3.5 text-right font-mono text-slate-400">–</td>
                </tr>

                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-3.5 text-center font-mono text-slate-400">16</td>
                  <td className="py-3 px-3.5 font-medium text-white">Hostel fee</td>
                  <td className="py-3 px-3.5 text-right font-mono">₹3,000</td>
                  <td className="py-3 px-3.5 text-right font-mono">₹3,000</td>
                </tr>

                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-3.5 text-center font-mono text-slate-400">17</td>
                  <td className="py-3 px-3.5 font-medium text-white">Hostel Caution Money (Refundable)</td>
                  <td className="py-3 px-3.5 text-right font-mono">₹1,800</td>
                  <td className="py-3 px-3.5 text-right font-mono text-slate-400">–</td>
                </tr>

                {/* TOTAL FOR HOSTELLERS */}
                <tr className="bg-indigo-950/50 font-bold border-t-2 border-indigo-500/30 text-indigo-200">
                  <td colSpan={2} className="py-4 px-3.5 text-white uppercase tracking-wider font-extrabold text-sm">
                    TOTAL (HOSTEL)
                  </td>
                  <td className="py-4 px-3.5 text-right font-mono font-black text-white text-sm sm:text-base">
                    ₹5,800
                  </td>
                  <td className="py-4 px-3.5 text-right font-mono font-black text-white text-sm sm:text-base">
                    ₹3,000
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* SECTION 3: OTHERS */}
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/70 border border-white/[0.08] shadow-2xl space-y-6">
          <div className="flex items-center gap-3 pb-3 border-b border-white/[0.08]">
            <div className="p-2.5 rounded-2xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-black text-white tracking-tight uppercase">
                OTHERS
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Incidental, examination re-evaluations, cards &amp; fines
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/[0.1] bg-slate-950/80">
                  <th className="py-3 px-3.5 text-xs font-bold text-slate-400 uppercase tracking-wider w-16 text-center">
                    Sl. No.
                  </th>
                  <th className="py-3 px-3.5 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Particulars
                  </th>
                  <th className="py-3 px-3.5 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">
                    Fee
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-xs sm:text-sm text-slate-200">
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-3.5 text-center font-mono text-slate-400">1</td>
                  <td className="py-3 px-3.5 font-medium text-white">Identity Card / Duplicate ID Card</td>
                  <td className="py-3 px-3.5 text-right font-mono font-bold text-white">₹150 per card</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-3.5 text-center font-mono text-slate-400">2</td>
                  <td className="py-3 px-3.5 font-medium text-white">Repeat of Exams</td>
                  <td className="py-3 px-3.5 text-right font-mono font-bold text-white">₹450 per paper</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-3.5 text-center font-mono text-slate-400">3</td>
                  <td className="py-3 px-3.5 font-medium text-white">
                    Late fine — Beyond 7 days of starting the course (For 2nd Semester and subsequent semesters)
                  </td>
                  <td className="py-3 px-3.5 text-right font-mono font-bold text-white">₹110 per day</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* ONLINE PAYMENT GATEWAY CTA */}
        <div className="p-6 sm:p-7 rounded-3xl bg-gradient-to-r from-emerald-950/50 to-slate-900/80 border border-emerald-500/30 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-base sm:text-lg font-bold text-white">
              Pay Semester Fees &amp; University Dues Online
            </h4>
            <p className="text-xs text-slate-300">
              Submit your tuition, examination, and hostel fees through the official SBI Collect portal.
            </p>
          </div>
          <button
            onClick={() => setActiveView('payment-portal')}
            className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs uppercase tracking-wider shadow-lg shadow-emerald-600/30 flex items-center gap-2 transition-all cursor-pointer flex-shrink-0"
          >
            <CreditCard className="w-4 h-4" />
            <span>Open Payment Portal</span>
            <ExternalLink className="w-3.5 h-3.5 text-emerald-200" />
          </button>
        </div>
      </div>
    </div>
  );
};
