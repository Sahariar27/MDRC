import React from 'react';
import { useData } from '../../context/DataContext';
import { 
  ArrowLeft, 
  Users, 
  Building2, 
  CheckCircle2, 
  Info,
  ShieldCheck
} from 'lucide-react';

export const SeatMatrixView: React.FC = () => {
  const { navigateBack, setActiveView } = useData();

  const seatData = [
    {
      slNo: 1,
      department: 'Department of Botany',
      programme: 'B.Sc. in Botany (Honours / Honours with Research)',
      seats: 10,
      code: 'BOT',
      type: 'Laboratory & Field Research'
    },
    {
      slNo: 2,
      department: 'Department of Chemistry',
      programme: 'B.Sc. in Chemistry (Honours / Honours with Research)',
      seats: 10,
      code: 'CHEM',
      type: 'Laboratory & Synthetic Chemistry'
    },
    {
      slNo: 3,
      department: 'Department of Mathematics',
      programme: 'B.Sc. in Mathematics (Honours / Honours with Research)',
      seats: 10,
      code: 'MATH',
      type: 'Theoretical & Computational'
    },
    {
      slNo: 4,
      department: 'Department of Physics',
      programme: 'B.Sc. in Physics (Honours / Honours with Research)',
      seats: 10,
      code: 'PHYS',
      type: 'Laboratory & Condensed Matter'
    },
    {
      slNo: 5,
      department: 'Department of Zoology',
      programme: 'B.Sc. in Zoology (Honours / Honours with Research)',
      seats: 20,
      code: 'ZOOL',
      type: 'Laboratory, Biodiversity & Bioscience'
    }
  ];

  const totalSeats = seatData.reduce((acc, curr) => acc + curr.seats, 0);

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
        <div className="flex items-center gap-2 text-xs font-bold text-blue-400 uppercase tracking-widest">
          <Users className="w-4 h-4" />
          <span>Institutional Capacity &amp; Allocation</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white mt-1">
          Seat Matrix &amp; Intake
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Sanctioned student intake capacity across undergraduate science departments at MDRC
        </p>
      </div>

      <div className="space-y-6">
        {/* Total Intake Banner Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-gradient-to-br from-blue-950/60 to-slate-900/60 border border-blue-500/30">
            <span className="text-[11px] font-bold text-blue-400 uppercase tracking-wider block">
              Total Approved Intake
            </span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-3xl sm:text-4xl font-black text-white">{totalSeats}</span>
              <span className="text-xs text-slate-400 font-medium">Students</span>
            </div>
            <span className="text-[11px] text-slate-400 mt-1 block">
              Academic Session 2026–2027
            </span>
          </div>

          <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-950/40 to-slate-900/60 border border-emerald-500/20">
            <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider block">
              Botany, Chem, Math, Phys
            </span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-3xl sm:text-4xl font-black text-white">10</span>
              <span className="text-xs text-slate-400 font-medium">Seats Each</span>
            </div>
            <span className="text-[11px] text-slate-400 mt-1 block">
              4 Departments (40 Total)
            </span>
          </div>

          <div className="p-5 rounded-2xl bg-gradient-to-br from-indigo-950/40 to-slate-900/60 border border-indigo-500/20">
            <span className="text-[11px] font-bold text-indigo-400 uppercase tracking-wider block">
              Department of Zoology
            </span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-3xl sm:text-4xl font-black text-white">20</span>
              <span className="text-xs text-slate-400 font-medium">Seats</span>
            </div>
            <span className="text-[11px] text-slate-400 mt-1 block">
              Expanded for High Admission Requests
            </span>
          </div>
        </div>

        {/* Seat Matrix Table */}
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-white/[0.08] shadow-2xl space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
            <div className="flex items-center gap-2.5">
              <Building2 className="w-5 h-5 text-blue-400" />
              <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                Departmental Seat Allocation Schedule
              </h2>
            </div>
            <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/20 text-xs font-semibold">
              NEP FYUGP (4-Year)
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/[0.1] bg-slate-950/80">
                  <th className="py-3 px-4 text-xs font-bold text-slate-400 uppercase tracking-wider w-16">
                    Sl. No.
                  </th>
                  <th className="py-3 px-4 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Department / Academic Programme
                  </th>
                  <th className="py-3 px-4 text-xs font-bold text-slate-400 uppercase tracking-wider w-24 text-center">
                    Code
                  </th>
                  <th className="py-3 px-4 text-xs font-bold text-slate-400 uppercase tracking-wider text-right w-32">
                    Seat Capacity
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-xs sm:text-sm text-slate-200">
                {seatData.map((item) => (
                  <tr key={item.slNo} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-3.5 px-4 font-mono text-slate-400">
                      {item.slNo}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-white">{item.department}</div>
                      <div className="text-xs text-slate-400 mt-0.5">{item.programme}</div>
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <span className="px-2 py-0.5 rounded bg-white/[0.06] font-mono text-xs font-bold text-slate-300 border border-white/[0.08]">
                        {item.code}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <span className="inline-flex items-center justify-center px-3 py-1 rounded-xl bg-blue-500/10 text-blue-300 font-bold border border-blue-500/20 text-sm">
                        {item.seats} Students
                      </span>
                    </td>
                  </tr>
                ))}
                {/* Total Row */}
                <tr className="bg-slate-950/90 font-bold border-t-2 border-white/[0.15]">
                  <td colSpan={3} className="py-4 px-4 text-white text-sm sm:text-base uppercase tracking-wider">
                    Total Sanctioned Intake Capacity
                  </td>
                  <td className="py-4 px-4 text-right">
                    <span className="inline-flex items-center justify-center px-4 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-300 font-black border border-emerald-500/30 text-base">
                      {totalSeats} Students
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Important Context Notes */}
        <div className="p-6 sm:p-7 rounded-3xl bg-slate-900/40 border border-white/[0.08] shadow-xl space-y-4">
          <div className="flex items-center gap-2 text-slate-200">
            <Info className="w-5 h-5 text-blue-400 flex-shrink-0" />
            <h3 className="text-base font-bold text-white">
              Institutional Clarifications &amp; Department Structure
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
            <div className="p-4 rounded-2xl bg-black/20 border border-white/[0.06] space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-bold text-indigo-400">
                <CheckCircle2 className="w-4 h-4 text-indigo-400" />
                <span>Zoology Enhanced Intake (20 Seats)</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                The Department of Zoology offers more seats (sanctioned intake of 20 students) due to the high number of admission requests and strong student demand.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-black/20 border border-white/[0.06] space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-400">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                <span>Department of English Course Integration</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                The Department of English does not offer an independent B.Sc. major seat intake; it delivers interdisciplinary Ability Enhancement (AEC), Skill Enhancement (SEC), and Language course credits across all five science departments.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950/60 border border-white/[0.06] text-xs text-slate-300 flex items-start gap-3">
            <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
            <span>
              <strong>Statutory Reservation:</strong> Seat reservations across Scheduled Tribes (ST), Scheduled Castes (SC), Other Backward Classes (OBC Non-Creamy Layer), Economically Weaker Sections (EWS), and Persons with Disabilities (PwD) are implemented as per Central University norms and Government of India mandates.
            </span>
          </div>
        </div>

        {/* Footer Navigation Action */}
        <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs text-slate-400">
            Ready to review eligibility criteria or fee structures?
          </span>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveView('admission-guidelines')}
              className="px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-xs font-bold text-white border border-white/[0.1] transition-colors cursor-pointer"
            >
              Admission Guidelines
            </button>
            <button
              onClick={() => setActiveView('fee-structure')}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white transition-colors cursor-pointer"
            >
              Fee Structure
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
