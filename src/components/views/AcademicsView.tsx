import React from 'react';
import { useData } from '../../context/DataContext';
import { 
  ArrowLeft, 
  GraduationCap, 
  Award, 
  BookOpen, 
  FlaskConical, 
  ExternalLink, 
  CheckCircle2, 
  Sparkles,
  Compass,
  FileText,
  Clock,
  ChevronRight,
  Layers,
  Calendar
} from 'lucide-react';

export const AcademicsView: React.FC = () => {
  const { navigateBack, academicTab, activeView, siteConfig } = useData();

  const effectiveTab = activeView === 'academic-structure' ? 'exit-options'
    : activeView === 'bsc-honours' ? 'bsc-honours'
    : activeView === 'bsc-research' ? 'bsc-research'
    : activeView === 'academic-overview' ? 'all'
    : (academicTab || 'all');

  const syllabusPortalUrl = siteConfig?.syllabusUrl || 'https://nagalanduniversity.ac.in/links/page/dynp-nep-fyugp-syllabus';

  // Dynamic header metadata per active tab
  const getHeaderMeta = () => {
    switch (effectiveTab) {
      case 'bsc-honours':
        return {
          badge: '3-Year Degree Track • NEP 2020 FYUGP',
          badgeColor: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
          title: 'B.Sc. (Honours) — 3 Years',
          description: 'Comprehensive 3-year (6 semesters, 120 credits) undergraduate science degree with foundational core disciplines, laboratory practicals, skill enhancement, and direct eligibility for conventional 2-year Master\'s (M.Sc.) programmes.'
        };
      case 'bsc-research':
        return {
          badge: '4-Year Research Track & Doctoral Pathway • NEP 2020 FYUGP',
          badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
          title: 'B.Sc. (Honours with Research) — 4 Years & Ph.D.',
          description: 'Advanced four-year undergraduate research degree comprising eight semesters and 160 credits, incorporating a 12-credit supervised thesis, Central Instrumentation Facility (CIF) access, and direct pathway to Ph.D. programmes under UGC regulations.'
        };
      case 'exit-options':
        return {
          badge: 'NEP 2020 Framework • Academic Bank of Credits',
          badgeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
          title: 'Academic Structure & NEP Exit Options (1 to 4 Years)',
          description: 'National Education Policy (NEP 2020) framework providing flexible multi-entry and multi-exit opportunities with certified credentials at every stage of undergraduate study.'
        };
      case 'programmes':
        return {
          badge: 'Departmental Disciplines • MDRC',
          badgeColor: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
          title: 'Undergraduate Science Disciplines (All 5 Departments)',
          description: 'Explore all five core scientific disciplines offered under the undergraduate science curriculum at MDRC: Botany, Chemistry, Mathematics, Physics, and Zoology.'
        };
      case 'all':
      default:
        return {
          badge: 'Academic Overview • MDRC Nagaland University',
          badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
          title: 'Academic Overview',
          description: 'Comprehensive overview of all academic pathways, NEP 2020 multiple exit options, 3-Year Honours, 4-Year Honours with Research (Ph.D. pathway), and all 5 Departmental Science Disciplines at Multi-Disciplinary Research Centre.'
        };
    }
  };

  const headerMeta = getHeaderMeta();

  // NEP Exit Options data
  const nepExitOptions = [
    {
      year: 'Year 1',
      semesters: 'Semesters I & II',
      award: 'Undergraduate Certificate in Science',
      credits: '40 Credits + 4-credit summer vocational internship',
      color: 'emerald',
      badge: '1-Year Exit',
      summary: 'Basic foundational science, laboratory safety, digital skills & core scientific reporting.',
      reentry: 'Re-entry permitted within 3 years into Year 2 (Semester III) via Academic Bank of Credits (ABC).'
    },
    {
      year: 'Year 2',
      semesters: 'Semesters III & IV',
      award: 'Undergraduate Diploma in Science',
      credits: '80 Credits + 4-credit summer internship / industrial training',
      color: 'blue',
      badge: '2-Year Exit',
      summary: 'Intermediate disciplinary scientific concepts, practical analytical methods & specialized electives.',
      reentry: 'Re-entry permitted within 3 years into Year 3 (Semester V) with credit transfer.'
    },
    {
      year: 'Year 3',
      semesters: 'Semesters V & VI',
      award: 'B.Sc. (Honours) Degree',
      credits: '120 Total Credits (6 Semesters)',
      color: 'amber',
      badge: '3-Year Completion / Exit',
      summary: 'Full major specialization, minor science disciplines, advanced laboratory investigations & employability.',
      reentry: 'Standard Bachelor Degree. Qualifies for conventional 2-Year Master (M.Sc.) and national competitive examinations.'
    },
    {
      year: 'Year 4',
      semesters: 'Semesters VII & VIII',
      award: 'B.Sc. (Honours with Research) Degree',
      credits: '160 Total Credits (> 7.0 CGPA required)',
      color: 'cyan',
      badge: '4-Year Research Completion',
      summary: 'Supervised Research Thesis / Dissertation (12 credits), Central Instrumentation Facility access & oral defense.',
      reentry: 'Direct eligibility for Ph.D. programmes under UGC regulations without requiring a Master degree, or 1-Year M.Sc.'
    },
    {
      year: 'Year 4 (Alt)',
      semesters: 'Semesters VII & VIII',
      award: '4-Year B.Sc. (Honours) Degree (Coursework)',
      credits: '160 Total Credits',
      color: 'indigo',
      badge: '4-Year Coursework Completion',
      summary: 'Advanced disciplinary elective papers, professional skill courses & specialized industry-oriented laboratory work.',
      reentry: 'Advanced 4-Year Bachelor Degree; qualifies for 1-Year Master (M.Sc.) degree.'
    }
  ];

  // All 5 Academic Disciplines data
  const scienceDisciplines = [
    {
      name: 'B.Sc. in Botany',
      department: 'Department of Botany',
      code: 'BOT',
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-500/10 border-emerald-500/20',
      tag: 'Plant Sciences & Ecology',
      overview: 'Study of plant diversity, taxonomy, floristic surveys of Nagaland & Northeast India, ethnobotany, plant physiology, tissue culture, and conservation biology.',
      keyAreas: ['Plant Taxonomy & Floristics', 'Ethnobotany of Nagaland', 'Plant Physiology & Genetics', 'Ecology & Biodiversity Conservation'],
      practicalFocus: 'Field excursions, herbarium curation, micro-propagation, and plant secondary metabolite extraction.'
    },
    {
      name: 'B.Sc. in Chemistry',
      department: 'Department of Chemistry',
      code: 'CHEM',
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/10 border-blue-500/20',
      tag: 'Chemical Sciences & Materials',
      overview: 'Comprehensive training in organic, inorganic, and physical chemistry, spectroscopy, green synthesis, materials science, and computational chemistry.',
      keyAreas: ['Organic Reaction Mechanisms', 'Coordination & Bio-inorganic Chemistry', 'Thermodynamics & Quantum Chemistry', 'Spectroscopic Techniques (UV, IR, NMR)'],
      practicalFocus: 'Volumetric and gravimetric analysis, organic synthesis, spectrophotometric assays, and chromatography.'
    },
    {
      name: 'B.Sc. in Mathematics',
      department: 'Department of Mathematics',
      code: 'MATH',
      color: 'text-amber-400',
      bgColor: 'bg-amber-500/10 border-amber-500/20',
      tag: 'Mathematical & Computational Sciences',
      overview: 'Rigorous foundation in abstract algebra, real & complex analysis, differential equations, mathematical modeling, numerical methods, and statistics.',
      keyAreas: ['Calculus & Differential Equations', 'Linear Algebra & Abstract Algebra', 'Mathematical Modeling & Statistics', 'Numerical Analysis & Programming'],
      practicalFocus: 'Computational mathematics, statistical computing using Python/MATLAB, and data-driven modeling.'
    },
    {
      name: 'B.Sc. in Physics',
      department: 'Department of Physics',
      code: 'PHYS',
      color: 'text-cyan-400',
      bgColor: 'bg-cyan-500/10 border-cyan-500/20',
      tag: 'Physical & Materials Sciences',
      overview: 'In-depth exploration of classical and quantum mechanics, electrodynamics, solid-state physics, materials science, electronics, and renewable energy devices.',
      keyAreas: ['Classical & Quantum Mechanics', 'Electrodynamics & Optics', 'Solid State Physics & Materials', 'Digital Electronics & Instrumentation'],
      practicalFocus: 'Thin-film preparation, electrochemical impedance measurements, optical spectrometry, and semiconductor testing.'
    },
    {
      name: 'B.Sc. in Zoology',
      department: 'Department of Zoology',
      code: 'ZOOL',
      color: 'text-purple-400',
      bgColor: 'bg-purple-500/10 border-purple-500/20',
      tag: 'Animal Sciences & Biodiversity',
      overview: 'Exploration of faunal diversity of Northeast India, animal physiology, cell biology, genetics, evolutionary biology, entomology, and soil ecology.',
      keyAreas: ['Faunal Biodiversity of Nagaland', 'Animal Physiology & Biochemistry', 'Genetics & Molecular Biology', 'Ecology, Entomology & Soil Biology'],
      practicalFocus: 'Specimen preparation and taxonomy, histological sectioning & staining, ecological sampling, and physiological tests.'
    }
  ];

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16">
      {/* Back Button */}
      <button
        onClick={navigateBack}
        className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white mb-6 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Home</span>
      </button>

      {/* Header */}
      <div className="mb-6 pb-5 border-b border-white/[0.08]">
        <div className="flex items-center gap-2 mb-2">
          <span className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold uppercase tracking-wider border ${headerMeta.badgeColor}`}>
            {headerMeta.badge}
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white">
          {headerMeta.title}
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed max-w-3xl">
          {headerMeta.description}
        </p>
      </div>

      <div className="space-y-10">
        {/* SECTION 1: NEP MULTIPLE EXIT OPTIONS */}
        {(effectiveTab === 'all' || effectiveTab === 'exit-options') && (
          <section id="nep-exit-options" className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-white/[0.06]">
              <div>
                <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider block">
                  NEP 2020 Framework
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight flex items-center gap-2">
                  <Layers className="w-5 h-5 text-amber-400" />
                  Multiple Entry & Exit Options (Undergraduate Science)
                </h2>
              </div>
              <span className="text-xs text-slate-400 font-mono">
                Academic Bank of Credits (ABC)
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              In accordance with the National Education Policy (NEP 2020), students enrolled in undergraduate science programmes at MDRC enjoy progressive flexibility with certified exit qualifications and seamless lateral re-entry:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {nepExitOptions.map((opt, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-slate-900/50 border border-white/[0.08] hover:border-white/[0.14] transition-all flex flex-col justify-between shadow-lg"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-lg bg-white/[0.05] border border-white/10 text-white font-mono text-[11px] font-bold">
                        {opt.year} • {opt.semesters}
                      </span>
                      <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider">
                        {opt.badge}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-white">
                      {opt.award}
                    </h3>

                    <div className="text-xs font-mono text-slate-400 bg-black/20 p-2 rounded-lg border border-white/[0.04]">
                      Requirement: <span className="text-slate-200">{opt.credits}</span>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed">
                      {opt.summary}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/[0.06] text-[11px] text-slate-400 flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                    <span>{opt.reentry}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Additional NEP Policy Guidance Box */}
            <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-3 mt-4">
              <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Key NEP 2020 Implementation Rules at Nagaland University
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300">
                <div className="p-3 rounded-xl bg-black/20 border border-white/[0.04]">
                  <strong className="text-white block mb-1">Academic Bank of Credits (ABC) ID:</strong>
                  All accumulated course credits are securely deposited in the National ABC digital repository for seamless transfer and institutional mobility.
                </div>
                <div className="p-3 rounded-xl bg-black/20 border border-white/[0.04]">
                  <strong className="text-white block mb-1">Lateral Re-entry Window:</strong>
                  Students who exit with a Certificate or Diploma may re-enter into the next semester within an active validity period of 3 years.
                </div>
              </div>
            </div>
          </section>
        )}

        {/* SECTION 2: B.Sc. (HONOURS) — 3 YEARS ONLY */}
        {(effectiveTab === 'all' || effectiveTab === 'bsc-honours') && (
          <section id="bsc-honours-section" className="p-6 sm:p-7 rounded-2xl bg-slate-900/50 border border-blue-500/20 space-y-5 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/[0.08]">
              <div>
                <span className="text-[11px] font-bold text-blue-400 uppercase tracking-wider block">
                  3-Year Degree Track
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight flex items-center gap-2">
                  <GraduationCap className="w-6 h-6 text-blue-400" />
                  B.Sc. (Honours) — 3-Year Course Details
                </h2>
              </div>
              <span className="px-3 py-1 rounded-xl bg-blue-500/10 text-blue-300 font-mono text-xs font-bold border border-blue-500/30 self-start sm:self-auto">
                6 Semesters • 120 Credits
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              The 3-Year <strong className="text-white">B.Sc. (Honours)</strong> programme provides a thorough grounding in scientific principles, experimental methodologies, analytical problem-solving, and disciplinary expertise across six academic semesters.
            </p>

            {/* Course Architecture Table/Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] space-y-1">
                <span className="text-[11px] font-bold text-blue-400 uppercase tracking-wider">Year 1 (Sem I & II)</span>
                <h4 className="text-xs font-bold text-white">Foundational Science</h4>
                <p className="text-[11px] text-slate-400 leading-normal">
                  Major Disciplinary Core (DSC), Minor Science Courses, Ability Enhancement (AEC - English & Environmental Studies), and Basic Laboratory Practicals.
                </p>
                <div className="text-[10px] text-slate-500 pt-1 font-mono">40 Credits Total</div>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] space-y-1">
                <span className="text-[11px] font-bold text-blue-400 uppercase tracking-wider">Year 2 (Sem III & IV)</span>
                <h4 className="text-xs font-bold text-white">Intermediate Specialisation</h4>
                <p className="text-[11px] text-slate-400 leading-normal">
                  Advanced Disciplinary Papers, Skill Enhancement Courses (SEC - Scientific Computing & Analytics), Value-Added Courses (VAC), and 4-Credit Summer Internship.
                </p>
                <div className="text-[10px] text-slate-500 pt-1 font-mono">40 Credits Total (80 Cumulative)</div>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] space-y-1">
                <span className="text-[11px] font-bold text-blue-400 uppercase tracking-wider">Year 3 (Sem V & VI)</span>
                <h4 className="text-xs font-bold text-white">Degree Completion</h4>
                <p className="text-[11px] text-slate-400 leading-normal">
                  In-depth Major Core Subjects, Discipline-Specific Electives (DSE), Capstone Laboratory Investigations, and Analytical Project.
                </p>
                <div className="text-[10px] text-slate-500 pt-1 font-mono">40 Credits Total (120 Cumulative)</div>
              </div>
            </div>

            {/* Specific 3-Year Key Highlights */}
            <div className="space-y-2.5 pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                Key Details of the 3-Year B.Sc. (Honours) Course
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                <div className="p-3 rounded-xl bg-black/20 border border-white/[0.04] flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                  <span><strong>Total Duration:</strong> 3 Academic Years (6 Semesters, Semesters I through VI).</span>
                </div>
                <div className="p-3 rounded-xl bg-black/20 border border-white/[0.04] flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                  <span><strong>Credit Requirement:</strong> Minimum 120 credits across DSC, DSE, SEC, AEC, VAC and Practicals.</span>
                </div>
                <div className="p-3 rounded-xl bg-black/20 border border-white/[0.04] flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                  <span><strong>Eligibility:</strong> 10+2 (Higher Secondary) in Science Stream or equivalent with prescribed marks.</span>
                </div>
                <div className="p-3 rounded-xl bg-black/20 border border-white/[0.04] flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                  <span><strong>Postgraduate Pathways:</strong> Direct eligibility for standard 2-Year Master of Science (M.Sc.) programmes.</span>
                </div>
                <div className="p-3 rounded-xl bg-black/20 border border-white/[0.04] flex items-start gap-2 sm:col-span-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                  <span><strong>Career Avenues:</strong> Fully recognized for UPSC, state civil services, banking, technical scientific assistant posts, and national graduate admissions (IIT-JAM, CUET-PG).</span>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* SECTION 3: B.Sc. (HONOURS WITH RESEARCH) — 4 YEARS & Ph.D. ONLY */}
        {(effectiveTab === 'all' || effectiveTab === 'bsc-research') && (
          <section id="bsc-research-section" className="p-6 sm:p-7 rounded-2xl bg-slate-900/50 border border-emerald-500/30 space-y-5 shadow-xl relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/[0.03] blur-3xl pointer-events-none -z-10" />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/[0.08]">
              <div>
                <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider block">
                  4-Year Advanced Research Track & Ph.D. Route
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight flex items-center gap-2">
                  <FlaskConical className="w-6 h-6 text-emerald-400" />
                  B.Sc. (Honours with Research) — 4-Year Details & Ph.D. Pathways
                </h2>
              </div>
              <span className="px-3 py-1 rounded-xl bg-emerald-500/10 text-emerald-300 font-mono text-xs font-bold border border-emerald-500/30 self-start sm:self-auto">
                8 Semesters • 160 Credits • Direct Ph.D.
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              The <strong className="text-white">B.Sc. (Honours with Research)</strong> is an elite fourth-year academic stream designed specifically for research-oriented scholars. It prepares students for high-level scientific investigation, doctoral research, and direct entry into Ph.D. programmes under UGC regulations.
            </p>

            {/* Criteria & 4th Year Deep Dive */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/20 space-y-2">
                <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Award className="w-4 h-4" />
                  Eligibility Criteria (&gt; 7.0 CGPA Gate)
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Students completing the first 3 years (Semesters I to VI) with a Cumulative Grade Point Average of <strong className="text-white">&gt; 7.0 (7.5 CGPA or higher aggregate)</strong> are eligible to enter the 4th-Year Research Stream.
                </p>
                <p className="text-[11px] text-slate-400 italic">
                  *Students with ≤ 7.0 CGPA can opt for the 4-year B.Sc. (Honours) Coursework Track (160 credits without research thesis).
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] space-y-2">
                <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4" />
                  4th Year Research Curriculum (Sem VII & VIII)
                </h4>
                <ul className="text-xs text-slate-300 space-y-1">
                  <li>• <strong>Supervised Research Project / Dissertation:</strong> 12 Credits of empirical laboratory work.</li>
                  <li>• <strong>Research Methodology & CIF Access:</strong> Instrumentation, statistical modeling & data ethics (4 Credits).</li>
                  <li>• <strong>Advanced Electives & Colloquium:</strong> Specialised papers & seminars (24 Credits).</li>
                </ul>
              </div>
            </div>

            {/* Direct Ph.D. & UGC Benefits Banner */}
            <div className="p-4 sm:p-5 rounded-xl bg-gradient-to-r from-emerald-950/40 to-slate-900 border border-emerald-500/30 space-y-3">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                Direct Ph.D. Admission Pathway (UGC FYUGP Provisions)
              </h4>
              <div className="space-y-2 text-xs text-slate-300">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>Direct Ph.D. Without Master's Degree:</strong> Under UGC FYUGP Regulations, graduates holding a 4-year B.Sc. (Honours with Research) with minimum 75% aggregate marks (or equivalent grade) are <strong>directly eligible to apply for admission to Ph.D. programmes</strong> in India and abroad without needing to do an M.Sc.
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>National Fellowship Eligibility:</strong> Candidates can directly appear for the UGC-CSIR NET JRF (Junior Research Fellowship) and national doctoral fellowship examinations.
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>Accelerated 1-Year Master's Option:</strong> If scholars choose to pursue a Master's degree, they require only 1 academic year (2 semesters) of study instead of the standard 2 years.
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>Research Thesis & Publication:</strong> Candidates defend their dissertation before an expert viva board and submit findings for peer-reviewed journal publication.
                  </span>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* SECTION 4: ALL 5 DISCIPLINARY PROGRAMMES */}
        {(effectiveTab === 'all' || effectiveTab === 'programmes') && (
          <section id="programmes-section" className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-white/[0.06]">
              <div>
                <span className="text-[11px] font-bold text-blue-400 uppercase tracking-wider block">
                  Undergraduate Academic Disciplines
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight flex items-center gap-2">
                  <Compass className="w-5 h-5 text-blue-400" />
                  Details of Every Programme (All 5 Science Departments)
                </h2>
              </div>
              <span className="text-xs text-slate-400 font-mono">
                3-Yr B.Sc. (Honours) & 4-Yr B.Sc. (Honours with Research)
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              MDRC offers four-year undergraduate programmes structured across five core science departments with concise curriculum outlines and state-of-the-art laboratory facilities:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {scienceDisciplines.map((prog, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-slate-900/50 border border-white/[0.08] hover:border-white/[0.14] transition-all space-y-3.5 shadow-lg"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                        {prog.department}
                      </span>
                      <h3 className={`text-base font-bold ${prog.color}`}>
                        {prog.name}
                      </h3>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-md bg-white/[0.05] text-slate-300 font-mono text-[11px] font-bold border border-white/10">
                      {prog.code}
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {prog.overview}
                  </p>

                  {/* Little Key Details */}
                  <div className="space-y-2 pt-1">
                    <div className="text-[11px] text-slate-300">
                      <strong className="text-white block mb-1">Core Thematic Modules:</strong>
                      <div className="flex flex-wrap gap-1.5">
                        {prog.keyAreas.map((area, aidx) => (
                          <span
                            key={aidx}
                            className="px-2 py-0.5 rounded bg-white/[0.03] border border-white/[0.06] text-[10px] text-slate-300"
                          >
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="p-2.5 rounded-xl bg-black/20 border border-white/[0.04] text-[11px] text-slate-400">
                      <strong className="text-slate-200">Practical & CIF Focus:</strong> {prog.practicalFocus}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[11px]">
                    <span className="text-slate-400">Tracks Available:</span>
                    <span className="text-slate-200 font-medium">3-Yr Hons / 4-Yr Hons with Research</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Official Nagaland University Syllabus Portal Banner (Shown on All Academics Overview & Disciplines) */}
      {(academicTab === 'all' || academicTab === 'programmes') && (
        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-blue-950/30 via-slate-900 to-emerald-950/30 border border-blue-500/30 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-sm font-bold text-white flex items-center gap-2 justify-center sm:justify-start">
              <ExternalLink className="w-4 h-4 text-blue-400" />
              Official Nagaland University NEP FYUGP Syllabus Portal
            </h4>
            <p className="text-xs text-slate-300 max-w-xl">
              Download semester-wise approved curricula, subject codes, and course credits directly from the university's central repository.
            </p>
          </div>
          <a
            href={syllabusPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-md shadow-blue-600/20 whitespace-nowrap flex items-center gap-1.5 cursor-pointer"
          >
            <span>Open Syllabus Portal</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      )}
    </div>
  );
};
