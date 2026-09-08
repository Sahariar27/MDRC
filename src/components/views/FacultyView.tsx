import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Mail, Phone, ExternalLink, ArrowLeft, User, Filter, Search, GraduationCap, Building2 } from 'lucide-react';
import { FacultyMember } from '../../types';
import { Breadcrumbs } from '../Breadcrumbs';

export const FacultyView: React.FC = () => {
  const { facultyList, navigateBack } = useData();
  const [selectedDept, setSelectedDept] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Extract unique departments
  const rawDepartments = Array.from(new Set(facultyList.map(f => f.department)));
  const departments = ['All', ...rawDepartments];

  const matchesFilter = (f: FacultyMember) => {
    const matchesDept = selectedDept === 'All' || f.department === selectedDept;
    const q = searchQuery.toLowerCase().trim();
    const matchesQuery = q === '' ||
      f.name.toLowerCase().includes(q) ||
      (f.department && f.department.toLowerCase().includes(q)) ||
      (f.specialisation && f.specialisation.toLowerCase().includes(q)) ||
      (f.email && f.email.toLowerCase().includes(q));
    return matchesDept && matchesQuery;
  };

  const centerIncharge = facultyList.find(f => f.category === 'Center Incharge' || f.id === 'fac-incharge');
  const fyugpFaculty = facultyList.filter(f => f.category !== 'Center Incharge' && f.id !== 'fac-incharge');

  const filteredIncharge = centerIncharge && matchesFilter(centerIncharge) ? centerIncharge : null;
  const filteredFyugp = fyugpFaculty.filter(matchesFilter);

  // Helper to format email in official university obfuscation format
  const formatDisplayEmail = (email: string) => {
    return email.replace('@', '[at]').replace(/\./g, '[dot]');
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-20">
      {/* Semantic Breadcrumbs */}
      <Breadcrumbs items={[{ label: 'Faculty Directory' }]} />

      {/* Back to Home Button */}
      <button
        onClick={navigateBack}
        className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white mb-6 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Home</span>
      </button>

      {/* Page Header */}
      <div className="mb-8 pb-6 border-b border-white/[0.08]">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-semibold uppercase tracking-wider mb-2">
          <GraduationCap className="w-3.5 h-3.5" />
          <span>Multi-Disciplinary Research Centre (MDRC)</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-1">
          Faculty Profiles
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-3xl leading-relaxed">
          Official academic faculty and research mentors of the Multi-Disciplinary Research Centre, Nagaland University, guiding multidisciplinary research and the Four-Year Undergraduate Programme (FYUGP).
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="mb-10 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900/50 border border-white/[0.08] backdrop-blur-md">
        {/* Department Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          <Filter className="w-4 h-4 text-slate-500 flex-shrink-0 mr-1" />
          {departments.map((dept) => (
            <button
              key={dept}
              onClick={() => setSelectedDept(dept)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                selectedDept === dept
                  ? 'bg-blue-600/40 text-blue-200 border border-blue-400/40 shadow-sm'
                  : 'bg-white/[0.03] text-slate-400 hover:text-white hover:bg-white/[0.06] border border-transparent'
              }`}
            >
              {dept}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative min-w-[240px]">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search faculty by name or discipline..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-950/80 border border-white/10 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500/60 transition-colors"
          />
        </div>
      </div>

      {/* Center Incharge Section */}
      {filteredIncharge && (
        <section className="mb-14">
          <div className="flex items-center gap-3 mb-5">
            <h2 className="text-sm sm:text-base font-bold text-blue-400 uppercase tracking-wider">
              Center Incharge
            </h2>
            <div className="h-px flex-1 bg-gradient-to-r from-blue-500/30 via-white/[0.06] to-transparent"></div>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-blue-500/30 backdrop-blur-xl shadow-2xl relative overflow-hidden group hover:border-blue-400/50 transition-all">
            {/* Subtle glow background */}
            <div className="absolute top-0 right-0 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>

            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8 relative z-10">
              {/* Photo */}
              <div className="w-32 h-36 sm:w-36 sm:h-44 rounded-2xl bg-slate-950 border-2 border-blue-500/40 overflow-hidden flex-shrink-0 shadow-xl relative">
                {filteredIncharge.photoUrl ? (
                  <img
                    src={filteredIncharge.photoUrl}
                    alt={`${filteredIncharge.name} - Centre Incharge, Multidisciplinary Research Centre (MDRC), Nagaland University`}
                    width="144"
                    height="176"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                    onError={(e) => {
                      // Fallback to official web URL if local path fails
                      (e.target as HTMLImageElement).src = 'https://mdrc.nagalanduniversity.ac.in/assets/img/ambrish.jpg';
                    }}
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-600">
                    <User className="w-12 h-12" />
                  </div>
                )}
              </div>

              {/* Information */}
              <div className="flex-1 text-center sm:text-left space-y-3">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 text-xs font-semibold">
                  <Building2 className="w-3.5 h-3.5 text-blue-400" />
                  <span>Center Incharge, MDRC</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {filteredIncharge.name}
                </h3>

                <p className="text-sm font-medium text-emerald-400">
                  {filteredIncharge.department}
                </p>

                {filteredIncharge.specialisation && (
                  <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
                    <span className="font-semibold text-slate-400">Research Areas: </span>
                    {filteredIncharge.specialisation}
                  </p>
                )}

                {/* Contact items */}
                <div className="pt-2 flex flex-wrap items-center justify-center sm:justify-start gap-3 text-xs">
                  {filteredIncharge.phone && (
                    <a
                      href={`tel:${filteredIncharge.phone}`}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-slate-300 transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{filteredIncharge.phone}</span>
                    </a>
                  )}

                  {filteredIncharge.email && (
                    <a
                      href={`mailto:${filteredIncharge.email}`}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-slate-300 hover:text-blue-300 transition-colors font-mono"
                    >
                      <Mail className="w-3.5 h-3.5 text-blue-400" />
                      <span>{formatDisplayEmail(filteredIncharge.email)}</span>
                    </a>
                  )}

                  {filteredIncharge.profileUrl && (
                    <a
                      href={filteredIncharge.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-all shadow-md shadow-blue-600/20"
                    >
                      <span>View Profile</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* FYUGP Faculty Section */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <h2 className="text-sm sm:text-base font-bold text-slate-200 uppercase tracking-wider">
            Faculty Members (for FYUGP)
          </h2>
          <div className="h-px flex-1 bg-gradient-to-r from-white/[0.12] via-white/[0.04] to-transparent"></div>
        </div>

        {filteredFyugp.length === 0 && !filteredIncharge ? (
          <div className="p-12 rounded-3xl bg-slate-900/30 border border-white/[0.06] text-center text-slate-400">
            <User className="w-10 h-10 mx-auto text-slate-600 mb-3" />
            <p className="text-sm font-medium">No faculty members found matching your search.</p>
            <button
              onClick={() => {
                setSelectedDept('All');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-1.5 rounded-xl bg-white/[0.06] text-xs font-semibold text-white hover:bg-white/[0.1] transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {filteredFyugp.map((faculty) => (
              <div
                key={faculty.id}
                className="p-5 sm:p-6 rounded-2xl bg-slate-900/50 border border-white/[0.08] hover:border-blue-500/30 hover:bg-slate-900/70 transition-all flex flex-col sm:flex-row items-start gap-4 sm:gap-5 shadow-lg relative group"
              >
                {/* Faculty Photo */}
                <div className="w-20 h-24 sm:w-24 sm:h-28 rounded-xl bg-slate-950 border border-white/10 overflow-hidden flex-shrink-0 flex items-center justify-center text-slate-500 shadow-inner group-hover:border-blue-500/30 transition-colors">
                  {faculty.photoUrl ? (
                    <img
                      src={faculty.photoUrl}
                      alt={`${faculty.name} - ${faculty.designation}, Department of ${faculty.department}, MDRC Nagaland University`}
                      width="96"
                      height="112"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top"
                      onError={(e) => {
                        const fallbackName = faculty.photoUrl?.split('/').pop();
                        if (fallbackName) {
                          (e.target as HTMLImageElement).src = `https://mdrc.nagalanduniversity.ac.in/assets/img/${fallbackName}`;
                        }
                      }}
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <User className="w-8 h-8 text-slate-600" />
                  )}
                </div>

                {/* Faculty Details */}
                <div className="flex-1 min-w-0 space-y-1.5">
                  <h3 className="text-base sm:text-lg font-bold text-white tracking-tight group-hover:text-blue-200 transition-colors">
                    {faculty.name}
                  </h3>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-emerald-400">
                      {faculty.department}
                    </span>
                  </div>

                  {/* Email & Phone */}
                  <div className="pt-2 space-y-1">
                    {faculty.email && (
                      <div>
                        <a
                          href={`mailto:${faculty.email}`}
                          title={`Send email to ${faculty.name}`}
                          className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-blue-400 transition-colors font-mono break-all"
                        >
                          <Mail className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
                          <span>{formatDisplayEmail(faculty.email)}</span>
                        </a>
                      </div>
                    )}

                    {faculty.phone && (
                      <div>
                        <a
                          href={`tel:${faculty.phone}`}
                          title={`Call ${faculty.name}`}
                          className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-emerald-400 transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                          <span>{faculty.phone}</span>
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

