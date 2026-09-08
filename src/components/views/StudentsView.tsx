import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Breadcrumbs } from '../Breadcrumbs';
import {
  Users,
  Award,
  GraduationCap,
  Building2,
  Mail,
  Phone,
  Calendar,
  Search,
  ArrowLeft
} from 'lucide-react';

export const StudentsView: React.FC = () => {
  const { studentRepresentatives = [], studentInfoList = [], navigateBack, academicTab } = useData();

  // Determine whether this is explicitly the student directory or the student representatives view
  const isInfoView = academicTab === 'info';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('All');

  const departments = ['All', 'Botany', 'Chemistry', 'Mathematics', 'Physics', 'Zoology', 'English'];

  // Filtered reps
  const filteredReps = studentRepresentatives.filter(rep => {
    const matchesDept = selectedDept === 'All' || rep.department === selectedDept;
    const q = searchQuery.toLowerCase().trim();
    const matchesQuery = !q ||
      rep.name.toLowerCase().includes(q) ||
      rep.role.toLowerCase().includes(q) ||
      rep.department.toLowerCase().includes(q) ||
      (rep.batch && rep.batch.toLowerCase().includes(q));
    return matchesDept && matchesQuery;
  });

  // Filtered info
  const filteredInfo = studentInfoList.filter(info => {
    const matchesDept = selectedDept === 'All' || info.department === selectedDept;
    const q = searchQuery.toLowerCase().trim();
    const matchesQuery = !q ||
      info.name.toLowerCase().includes(q) ||
      info.rollNumber.toLowerCase().includes(q) ||
      info.department.toLowerCase().includes(q);
    return matchesDept && matchesQuery;
  });

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-20">
      {/* Semantic Breadcrumbs */}
      <Breadcrumbs
        items={[
          { label: 'Students', active: false },
          { label: isInfoView ? 'Student Info' : 'Student Representatives', active: true }
        ]}
      />

      {/* Header Section */}
      <div className="mb-8 text-center sm:text-left flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-3">
            {isInfoView ? (
              <>
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Student Directory & Registry</span>
              </>
            ) : (
              <>
                <Award className="w-3.5 h-3.5" />
                <span>Student Representative & Leadership</span>
              </>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white">
            {isInfoView ? 'Student Info Directory' : 'Student Representatives'}
          </h1>
          <p className="text-sm sm:text-base text-slate-400 mt-2 max-w-2xl">
            {isInfoView
              ? 'Official student enrollment registry and academic directory at Multidisciplinary Research Centre (MDRC), Nagaland University.'
              : 'Official student representatives, council secretaries, and department delegates representing the student body at MDRC, Nagaland University.'}
          </p>
        </div>

        <button
          onClick={navigateBack}
          className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back</span>
        </button>
      </div>

      {/* Dedicated Filter & Search Bar - (No Top Sliding Tab) */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 bg-white/[0.02] border border-white/[0.08] p-3.5 rounded-2xl">
        <div className="text-xs text-slate-400 font-medium px-1">
          {isInfoView ? (
            <>
              Showing <span className="text-white font-bold">{filteredInfo.length}</span> {filteredInfo.length === 1 ? 'student record' : 'student records'}
            </>
          ) : (
            <>
              Showing <span className="text-white font-bold">{filteredReps.length}</span> {filteredReps.length === 1 ? 'representative' : 'representatives'}
            </>
          )}
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={isInfoView ? "Search students or roll no..." : "Search representatives..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>
          <select
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
            className="px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-indigo-500 cursor-pointer"
          >
            {departments.map(d => (
              <option key={d} value={d} className="bg-slate-900 text-white">
                {d === 'All' ? 'All Departments' : `Dept. of ${d}`}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* STUDENT REPRESENTATIVE VIEW: Render Only Representative Data, Nothing Else */}
      {!isInfoView && (
        <div>
          {filteredReps.length === 0 ? (
            <div className="text-center py-16 rounded-3xl bg-white/[0.02] border border-white/[0.06]">
              <Award className="w-10 h-10 text-slate-600 mx-auto mb-3" />
              <h3 className="text-base font-bold text-slate-300">No student representatives found</h3>
              <p className="text-xs text-slate-500 mt-1">Try resetting your search query or department filter.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredReps.map((rep) => (
                <div
                  key={rep.id}
                  className="p-6 rounded-3xl bg-white/[0.02] border border-white/[0.08] hover:border-indigo-500/40 transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-lg bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 text-[11px] font-bold uppercase tracking-wider">
                        {rep.role}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        rep.status === 'former'
                          ? 'bg-slate-700 text-slate-300'
                          : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      }`}>
                        {rep.status === 'former' ? 'Former' : 'Active'}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-base font-bold text-white">
                        {rep.name}
                      </h3>
                      <p className="text-xs text-slate-400 flex items-center gap-1.5 mt-1">
                        <Building2 className="w-3.5 h-3.5 text-slate-500" />
                        <span>Department of {rep.department}</span>
                      </p>
                    </div>

                    <div className="pt-2 border-t border-white/[0.06] space-y-1.5 text-xs text-slate-400">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-slate-500" />
                        <span>Batch: <strong className="text-slate-200">{rep.batch || rep.batchOrSemester || 'N/A'}</strong></span>
                      </div>
                      {rep.email && (
                        <div className="flex items-center gap-2 truncate">
                          <Mail className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
                          <span className="truncate text-slate-300">{rep.email}</span>
                        </div>
                      )}
                      {rep.phone && (
                        <div className="flex items-center gap-2">
                          <Phone className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
                          <span>{rep.phone}</span>
                        </div>
                      )}
                    </div>

                    {rep.bio && (
                      <p className="text-xs text-slate-400 italic bg-black/20 p-3 rounded-xl border border-white/[0.04]">
                        "{rep.bio}"
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* STUDENT INFO DIRECTORY VIEW: Render Only Info Directory When Explicitly Navigated */}
      {isInfoView && (
        <div>
          {filteredInfo.length === 0 ? (
            <div className="text-center py-16 rounded-3xl bg-white/[0.02] border border-white/[0.06]">
              <GraduationCap className="w-10 h-10 text-slate-600 mx-auto mb-3" />
              <h3 className="text-base font-bold text-slate-300">No student directory records found</h3>
              <p className="text-xs text-slate-500 mt-1">Try resetting your search query or department filter.</p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-3xl border border-white/[0.08] bg-white/[0.01]">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-white/[0.08] bg-black/40 text-slate-400 font-bold uppercase tracking-wider text-[11px]">
                    <th className="p-4">Roll Number</th>
                    <th className="p-4">Student Name</th>
                    <th className="p-4">Department</th>
                    <th className="p-4">Programme & Semester</th>
                    <th className="p-4">Contact</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.04]">
                  {filteredInfo.map((info) => (
                    <tr key={info.id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="p-4 font-mono text-indigo-300 font-semibold whitespace-nowrap">
                        {info.rollNumber}
                      </td>
                      <td className="p-4 font-semibold text-white whitespace-nowrap">
                        {info.name}
                      </td>
                      <td className="p-4 text-slate-300 whitespace-nowrap">
                        {info.department}
                      </td>
                      <td className="p-4 text-slate-300 whitespace-nowrap">
                        <div>{info.programme}</div>
                        <div className="text-slate-500 text-[11px]">{info.semester}</div>
                      </td>
                      <td className="p-4 text-slate-400 whitespace-nowrap">
                        {info.email && <div className="text-slate-300">{info.email}</div>}
                        {info.phone && <div className="text-slate-500 text-[11px]">{info.phone}</div>}
                        {!info.email && !info.phone && <span className="text-slate-600">—</span>}
                      </td>
                      <td className="p-4 whitespace-nowrap">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          info.status === 'Enrolled'
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : info.status === 'Graduated'
                            ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                            : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                        }`}>
                          {info.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
