import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Mail, ArrowLeft, User, Filter, SlidersHorizontal, Search } from 'lucide-react';

export const FacultyView: React.FC = () => {
  const { facultyList, setActiveView } = useData();
  const [selectedDept, setSelectedDept] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Extract unique departments
  const departments = ['All', ...Array.from(new Set(facultyList.map(f => f.department)))];

  const filteredFaculty = facultyList.filter(f => {
    const matchesDept = selectedDept === 'All' || f.department === selectedDept;
    const matchesQuery = searchQuery === '' || 
      f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.specialisation.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.department.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDept && matchesQuery;
  });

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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-white/[0.08]">
        <div>
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">
            Academic Directory
          </span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white mt-1">
            Faculty Details
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Multi-Disciplinary Research Centre research faculty and associated academic staff.
          </p>
        </div>

        <button
          onClick={() => setActiveView('admin')}
          className="self-start sm:self-auto text-xs text-slate-400 hover:text-blue-300 transition-colors flex items-center gap-1.5 font-medium px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.06]"
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-blue-400" />
          <span>Manage Faculty</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="mb-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
        {/* Department Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          <Filter className="w-4 h-4 text-slate-500 flex-shrink-0 mr-1" />
          {departments.map((dept) => (
            <button
              key={dept}
              onClick={() => setSelectedDept(dept)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                selectedDept === dept
                  ? 'bg-blue-600/30 text-blue-200 border border-blue-500/40 shadow-sm'
                  : 'bg-white/[0.03] text-slate-400 hover:text-white hover:bg-white/[0.06] border border-transparent'
              }`}
            >
              {dept}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative min-w-[220px]">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search faculty..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-950/60 border border-white/10 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500/50"
          />
        </div>
      </div>

      {/* Faculty List Grid */}
      {filteredFaculty.length === 0 ? (
        <div className="p-10 rounded-2xl bg-white/[0.02] border border-white/[0.06] text-center text-slate-400">
          <p className="text-sm">No faculty members found for the selected filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {filteredFaculty.map((faculty) => (
            <div
              key={faculty.id}
              className="p-5 sm:p-6 rounded-2xl bg-slate-900/40 border border-white/[0.08] hover:border-white/[0.14] transition-all flex flex-col sm:flex-row items-start gap-5 shadow-lg"
            >
              {/* Photo / Placeholder */}
              <div className="w-20 h-24 sm:w-24 sm:h-28 rounded-xl bg-slate-950/90 border border-white/10 overflow-hidden flex-shrink-0 flex items-center justify-center text-slate-500 shadow-inner">
                {faculty.photoUrl ? (
                  <img
                    src={faculty.photoUrl}
                    alt={faculty.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <User className="w-8 h-8 text-slate-600" />
                )}
              </div>

              {/* Faculty Information */}
              <div className="flex-1 min-w-0 space-y-1.5">
                <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                  {faculty.name}
                </h3>

                <p className="text-xs font-semibold text-emerald-400">
                  {faculty.designation}
                </p>

                <div className="pt-1">
                  <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block">
                    Department / Discipline:
                  </span>
                  <p className="text-xs text-slate-200 font-medium">
                    {faculty.department}
                  </p>
                </div>

                <div className="pt-1">
                  <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block">
                    Specialisation:
                  </span>
                  <p className="text-xs text-slate-300">
                    {faculty.specialisation}
                  </p>
                </div>

                {faculty.email && (
                  <div className="pt-2">
                    <a
                      href={`mailto:${faculty.email}`}
                      className="inline-flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span className="truncate">{faculty.email}</span>
                    </a>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
