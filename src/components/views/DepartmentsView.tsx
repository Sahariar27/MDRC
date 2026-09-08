import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { FacultyMember } from '../../types';
import {
  ArrowLeft,
  GraduationCap,
  Users,
  BookOpen,
  ExternalLink,
  Mail,
  Phone,
  CheckCircle2,
  FileText,
  Info,
  Languages
} from 'lucide-react';
import { Breadcrumbs } from '../Breadcrumbs';

interface SyllabusDetail {
  code: string;
  credits: string;
  duration: string;
  summary: string;
  keyPapers: string[];
  practicalModules: string[];
  fileName: string;
  directPdfUrl?: string;
  pdfOptions?: { label: string; url: string; badge?: string }[];
}

const departmentalSyllabusData: Record<string, SyllabusDetail> = {
  botany: {
    code: 'BOT-NEP-FYUGP',
    credits: '120 (3-Yr Hons) / 160 (4-Yr Research) Credits',
    duration: '6 to 8 Semesters (Undergraduate Science)',
    directPdfUrl: 'https://nagalanduniversity.ac.in/file/documents/bFiwfTBJ9MajRWx79UbbFP0A4Vc22iizxhI6AY57.pdf',
    summary: 'Comprehensive botany curriculum focusing on plant diversity, floristic taxonomy of Nagaland & Eastern Himalayas, ethnobotany, plant physiology, biotechnology, and conservation biology.',
    keyPapers: [
      'Plant Diversity & Cryptogamic Botany (Sem I)',
      'Plant Systematics & Ethnobotany of Northeast India (Sem II)',
      'Plant Anatomy, Embryology & Developmental Biology (Sem III)',
      'Cell Biology, Genetics & Plant Breeding (Sem IV)',
      'Plant Physiology & Biochemistry (Sem V)',
      'Molecular Biology & Plant Biotechnology (Sem VI)',
      'Advanced Himalayan Ecology & Conservation (Sem VII - Research)',
      'Undergraduate Research Dissertation & Project (Sem VIII - Research)'
    ],
    practicalModules: [
      'Herbarium preparation and plant taxonomy field collection',
      'Microtomy, histological staining and microscopic analysis',
      'Physiological assays, chlorophyll estimation and enzyme kinetics',
      'Tissue culture techniques and plant metabolite extraction'
    ],
    fileName: 'BSc_Botany_NEP_FYUGP_Curriculum_NU.pdf'
  },
  chemistry: {
    code: 'CHEM-NEP-FYUGP',
    credits: '120 (3-Yr Hons) / 160 (4-Yr Research) Credits',
    duration: '6 to 8 Semesters (Undergraduate Science)',
    directPdfUrl: 'https://nagalanduniversity.ac.in/file/documents/yrQ4T6T5MQlfaE8kO9aInd3x0SNKfB3oRK3EH8T0.pdf',
    summary: 'Rigorous chemical sciences curriculum covering fundamental and advanced domains of organic, inorganic, physical, and analytical chemistry, with high emphasis on green synthesis and CIF instrumentation.',
    keyPapers: [
      'Inorganic Chemistry: Atomic Structure & Chemical Bonding (Sem I)',
      'Organic Chemistry: Hydrocarbons & Stereochemistry (Sem II)',
      'Physical Chemistry: Thermodynamics & Chemical Kinetics (Sem III)',
      'Analytical Chemistry, Electrochemistry & Spectroscopy (Sem IV)',
      'Coordination Chemistry & Reaction Mechanisms (Sem V)',
      'Quantum Chemistry, Spectroscopy (UV, IR, NMR) & Polymers (Sem VI)',
      'Materials Science, Corrosion Science & Green Catalysis (Sem VII - Research)',
      'Undergraduate Research Dissertation & Thesis (Sem VIII - Research)'
    ],
    practicalModules: [
      'Semi-micro qualitative and quantitative inorganic salt analysis',
      'Organic compound separation, functional group identification and synthesis',
      'Conductometry, potentiometry and pH-metric titrations',
      'Spectrophotometric measurements and CIF instrument access'
    ],
    fileName: 'BSc_Chemistry_NEP_FYUGP_Curriculum_NU.pdf'
  },
  mathematics: {
    code: 'MATH-NEP-FYUGP',
    credits: '120 (3-Yr Hons) / 160 (4-Yr Research) Credits',
    duration: '6 to 8 Semesters (Undergraduate Science)',
    directPdfUrl: 'https://nagalanduniversity.ac.in/file/documents/sejGvtXxbCeGpmVfCm2XmxAM30TvlGaL2nnu69aV.pdf',
    summary: 'Pure and applied mathematics curriculum designed to build mathematical maturity, abstract reasoning, computational modeling, and analytical problem-solving abilities.',
    keyPapers: [
      'Calculus, Analytical Geometry & Vector Analysis (Sem I)',
      'Real Analysis, Sequences & Infinite Series (Sem II)',
      'Abstract Algebra: Group Theory & Matrices (Sem III)',
      'Ordinary & Partial Differential Equations (Sem IV)',
      'Complex Analysis & Metric Spaces (Sem V)',
      'Linear Algebra, Ring Theory & Numerical Analysis (Sem VI)',
      'Advanced Mathematical Modeling & Optimization (Sem VII - Research)',
      'Undergraduate Research Project & Mathematical Dissertation (Sem VIII - Research)'
    ],
    practicalModules: [
      'Computational Mathematics Laboratory (Python / MATLAB / R)',
      'Numerical algorithm implementation and error estimation',
      'Statistical data simulation and regression modeling',
      'Differential equations modeling of natural multidisciplinary systems'
    ],
    fileName: 'BSc_Mathematics_NEP_FYUGP_Curriculum_NU.pdf'
  },
  physics: {
    code: 'PHYS-NEP-FYUGP',
    credits: '120 (3-Yr Hons) / 160 (4-Yr Research) Credits',
    duration: '6 to 8 Semesters (Undergraduate Science)',
    directPdfUrl: 'https://nagalanduniversity.ac.in/file/documents/mEkp670QBClZoNkuHs2kI2ipI0jJ4OD1kzELYDqy.pdf',
    pdfOptions: [
      {
        label: 'View Syllabus (Without Research)',
        url: 'https://nagalanduniversity.ac.in/file/documents/mEkp670QBClZoNkuHs2kI2ipI0jJ4OD1kzELYDqy.pdf',
        badge: '3 Years'
      },
      {
        label: 'View Syllabus (With Research)',
        url: 'https://nagalanduniversity.ac.in/file/documents/fz3GHGhn5QNWLmrBYK5Qg1mPVgPtwCI3fMOGdobv.pdf',
        badge: '4 Years & Ph.D.'
      }
    ],
    summary: 'Core physics and advanced materials curriculum emphasizing classical and quantum mechanics, solid state physics, energy storage systems, electronics, and experimental characterization.',
    keyPapers: [
      'Mathematical Physics, Mechanics & Wave Motion (Sem I)',
      'Electricity, Magnetism & Electromagnetic Theory (Sem II)',
      'Thermal Physics & Statistical Mechanics (Sem III)',
      'Quantum Mechanics, Optics & Lasers (Sem IV)',
      'Solid State Physics & Materials Science (Sem V)',
      'Analog & Digital Electronics and Instrumentation (Sem VI)',
      'Solid State Ionics, Batteries & Fuel Cells (Sem VII - Research)',
      'Undergraduate Experimental Research Thesis (Sem VIII - Research)'
    ],
    practicalModules: [
      'Optics and spectrometer wavelength calibration measurements',
      'Semiconductor diode, transistor, and digital logic gate experiments',
      'Thin film preparation, electrical resistivity and impedance analysis',
      'Central Instrumentation Facility (CIF) material characterization'
    ],
    fileName: 'BSc_Physics_NEP_FYUGP_Curriculum_NU.pdf'
  },
  zoology: {
    code: 'ZOOL-NEP-FYUGP',
    credits: '120 (3-Yr Hons) / 160 (4-Yr Research) Credits',
    duration: '6 to 8 Semesters (Undergraduate Science)',
    directPdfUrl: 'https://nagalanduniversity.ac.in/file/documents/XAhXSJdi5Eo11TtjbTE7wlboNSHDHgeA9xE9ePI7.pdf',
    summary: 'Comprehensive animal biology curriculum covering non-chordate & chordate diversity, animal physiology, molecular genetics, regional faunal biodiversity of Nagaland, and ecology.',
    keyPapers: [
      'Non-Chordata Diversity & Comparative Anatomy (Sem I)',
      'Chordata Biology, Comparative Anatomy & Evolution (Sem II)',
      'Cell Biology, Genetics & Molecular Cytogenetics (Sem III)',
      'Animal Physiology & Biochemistry (Sem IV)',
      'Developmental Biology & Endocrinology (Sem V)',
      'Ecology, Wildlife Management & Evolutionary Biology (Sem VI)',
      'Soil Zoology, Entomology & Faunal Biodiversity of NE India (Sem VII - Research)',
      'Undergraduate Zoological Research Dissertation (Sem VIII - Research)'
    ],
    practicalModules: [
      'Dissection and virtual simulation of anatomical systems',
      'Histological permanent slide preparation and tissue staining',
      'Faunal field surveys, ecological sampling and taxonomy keys',
      'Haematology, blood grouping and physiological biochemical tests'
    ],
    fileName: 'BSc_Zoology_NEP_FYUGP_Curriculum_NU.pdf'
  }
};

// Helper function to resolve reliable faculty photo path
const getFacultyPhotoPath = (member: FacultyMember) => {
  if (member.photoUrl && member.photoUrl.trim() !== '') {
    return member.photoUrl;
  }
  const name = (member.name || '').toLowerCase();
  if (name.includes('thejano')) return '/assets/img/thejano.jpg';
  if (name.includes('luchieu')) return '/assets/img/luchieu.jpg';
  if (name.includes('priyanka')) return '/assets/img/priyanka.jpg';
  if (name.includes('ankan')) return '/assets/img/ankan.jpg';
  if (name.includes('jackson')) return '/assets/img/jackson.jpg';
  if (name.includes('paramjyot')) return '/assets/img/paramjyot.jpg';
  if (name.includes('abuno')) return '/assets/img/abuno.jpg';
  if (name.includes('lirikum')) return '/assets/img/lirikum.jpg';
  if (name.includes('alka')) return '/assets/img/alka.jpg';
  if (name.includes('ambrish')) return '/assets/img/ambrish.jpg';
  return '/assets/img/mdrc-logo.png';
};

// Clean, robust Faculty Avatar Component
const FacultyAvatar: React.FC<{ member: FacultyMember }> = ({ member }) => {
  const [imgError, setImgError] = useState(false);
  const photoSrc = getFacultyPhotoPath(member);

  return (
    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-slate-800 border border-white/10 overflow-hidden flex-shrink-0 relative shadow-inner">
      {!imgError ? (
        <img
          src={photoSrc}
          alt={member.name}
          className="w-full h-full object-cover object-top"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-blue-950/60 text-blue-300 font-bold text-base border border-blue-500/20">
          {member.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
        </div>
      )}
    </div>
  );
};

export const DepartmentsView: React.FC = () => {
  const {
    departments,
    facultyList,
    selectedDepartment,
    navigateBack,
    siteConfig
  } = useData();

  const syllabusPortalUrl =
    siteConfig?.syllabusUrl ||
    'https://nagalanduniversity.ac.in/links/page/dynp-nep-fyugp-syllabus';

  // Normalize current selected department
  const currentDeptKey = (selectedDepartment || 'Botany').toLowerCase();

  // Helper to match faculty members to current department
  const getDeptKey = (name: string) => {
    const n = name.toLowerCase();
    if (n.includes('botan')) return 'botany';
    if (n.includes('chem')) return 'chemistry';
    if (n.includes('math')) return 'mathematics';
    if (n.includes('phys')) return 'physics';
    if (n.includes('zool')) return 'zoology';
    if (n.includes('eng')) return 'english';
    return n;
  };

  const englishFallback = {
    id: 'dept-english',
    name: 'Department of English',
    code: 'DEPT-ENG',
    disciplines: ['Ability Enhancement Courses (AEC)', 'Skill Enhancement Courses (SEC)', 'Language Courses (3 & 2 Credits)', 'Academic & Scientific Writing'],
    overview: 'The Department of English supports foundational and professional communicative proficiencies across all science streams at the Multi-Disciplinary Research Centre.'
  };

  // Find current department item
  let currentDept =
    departments.find(d => d.name.toLowerCase().includes(currentDeptKey) || d.id.toLowerCase().includes(currentDeptKey));

  if (!currentDept && currentDeptKey.includes('eng')) {
    currentDept = englishFallback;
  }

  if (!currentDept) {
    currentDept = departments[0] || englishFallback;
  }

  const currentKey = getDeptKey(currentDept.name);
  const isEnglishDept = currentKey === 'english';

  // Filter faculty strictly for this department EXCLUDING Centre Incharge / Coordinator
  const deptFaculty = facultyList.filter(fac => {
    // Explicitly exclude Centre Incharge / Coordinator (Prof. Ambrish Singh)
    const isCentreIncharge =
      fac.category === 'Center Incharge' ||
      fac.id === 'fac-incharge' ||
      (fac.designation && fac.designation.toLowerCase().includes('incharge')) ||
      (fac.designation && fac.designation.toLowerCase().includes('coordinator')) ||
      fac.name.toLowerCase().includes('ambrish');

    if (isCentreIncharge) {
      return false;
    }

    const facDept = (fac.department || '').toLowerCase();
    return facDept.includes(currentKey);
  });

  const syllabusInfo = departmentalSyllabusData[currentKey] || departmentalSyllabusData['chemistry'];

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16">
      {/* Semantic Breadcrumbs */}
      <Breadcrumbs items={[{ label: 'Departments', view: 'departments' }, { label: currentDept.name }]} />

      {/* Back Button */}
      <button
        onClick={navigateBack}
        className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white mb-6 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Home</span>
      </button>

      {/* Main Single Department View */}
      <div className="space-y-10">
        {/* Department Title Header (No sliding tabs at top) */}
        <div className="p-6 sm:p-7 rounded-3xl bg-slate-900/60 border border-white/[0.08] shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2.5 py-1 rounded-lg bg-blue-500/10 border border-blue-500/20 font-mono text-xs font-bold text-blue-400">
                  {currentDept.code || `DEPT-${currentKey.toUpperCase().slice(0, 4)}`}
                </span>
                <span className="text-[11px] text-slate-400 font-medium">
                  Multi-Disciplinary Research Centre • Nagaland University
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
                {currentDept.name}
              </h1>
            </div>

            <div className="self-start sm:self-auto">
              {isEnglishDept ? (
                <span className="px-3 py-1.5 rounded-xl bg-amber-500/10 text-amber-300 border border-amber-500/20 text-xs font-bold inline-flex items-center gap-1.5">
                  <Languages className="w-4 h-4" />
                  <span>AEC, SEC & Language (3 & 2 Credits)</span>
                </span>
              ) : (
                <span className="px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold inline-flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4" />
                  <span>NEP FYUGP (3 & 4 Years)</span>
                </span>
              )}
            </div>
          </div>
        </div>

        {/* 1. TOP SECTION: FACULTY MEMBERS OF THIS DEPARTMENT ONLY */}
        <section className="space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-white/[0.08]">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <Users className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[11px] font-bold text-amber-400 uppercase tracking-widest block">
                  Academic Faculty
                </span>
                <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                  Faculty Members — {currentDept.name}
                </h2>
              </div>
            </div>

            <span className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-slate-300 text-xs font-semibold">
              {deptFaculty.length} {deptFaculty.length === 1 ? 'Faculty Member' : 'Faculty Members'}
            </span>
          </div>

          {deptFaculty.length === 0 ? (
            <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/[0.06] text-center text-slate-400 text-xs">
              Faculty profiles for this department are being updated.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {deptFaculty.map(member => (
                <div
                  key={member.id}
                  className="p-5 rounded-2xl bg-slate-900/50 border border-white/[0.08] hover:border-blue-500/30 transition-all shadow-lg flex gap-4 items-start"
                >
                  {/* Fixed Profile Picture */}
                  <FacultyAvatar member={member} />

                  {/* Profile Details (Specialisation removed as requested) */}
                  <div className="flex-1 min-w-0 space-y-1.5">
                    <h3 className="text-base font-bold text-white tracking-tight leading-tight">
                      {member.name}
                    </h3>

                    <p className="text-xs font-semibold text-blue-400">
                      {member.designation}
                    </p>

                    <div className="pt-2 space-y-1 text-xs">
                      {member.email && (
                        <div className="flex items-center gap-1.5 text-slate-400">
                          <Mail className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
                          <a
                            href={`mailto:${member.email}`}
                            className="hover:text-blue-300 truncate transition-colors"
                          >
                            {member.email}
                          </a>
                        </div>
                      )}
                      {(member.phone || member.contact) && (
                        <div className="flex items-center gap-1.5 text-slate-400">
                          <Phone className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                          <a
                            href={`tel:${member.phone || member.contact}`}
                            className="hover:text-emerald-300 transition-colors"
                          >
                            {member.phone || member.contact}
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

        {/* CONDITIONAL RENDERING: FOR ENGLISH VS OTHER DEPARTMENTS */}
        {isEnglishDept ? (
          <div className="space-y-8">
            {/* Academic Scope & Interdisciplinary Course Structure */}
            <section className="p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-blue-500/20 shadow-xl space-y-6 relative overflow-hidden">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20 flex-shrink-0">
                  <Info className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-amber-500/10 text-amber-300 border border-amber-500/20 text-xs font-semibold">
                    Academic Scope & Course Structure
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                    Undergraduate Curriculum Framework
                  </h2>
                  <p className="text-sm sm:text-base text-slate-100 font-medium leading-relaxed">
                    English department doesn&apos;t offer any B.Sc. course. It is included in other subjects like Botany, Chemistry, Mathematics, Physics, and Zoology for SEC, AEC, and Language 3 &amp; 2 credit courses.
                  </p>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Under the National Education Policy (NEP) Four-Year Undergraduate Programme (FYUGP), English serves as a foundational communicative, literary, and research-writing pillar across all undergraduate science streams at the Multi-Disciplinary Research Centre.
                  </p>
                </div>
              </div>

              {/* Grid: Science Subjects Included & Course Structure */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                {/* Science Disciplines Included */}
                <div className="p-5 rounded-2xl bg-slate-950/60 border border-white/[0.06] space-y-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-blue-400 block">
                    Included in Other Subjects:
                  </span>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    English coursework is integrated into the degree curriculum of students in all science disciplines:
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {['Botany', 'Chemistry', 'Mathematics', 'Physics', 'Zoology'].map((subj) => (
                      <span
                        key={subj}
                        className="px-3 py-1.5 rounded-xl bg-blue-500/10 text-blue-300 text-xs font-semibold border border-blue-500/20"
                      >
                        {subj}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Course Categories & Credits */}
                <div className="p-5 rounded-2xl bg-slate-950/60 border border-white/[0.06] space-y-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 block">
                    Course Categories &amp; Credit Modules:
                  </span>
                  <ul className="space-y-2 text-xs text-slate-300">
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 flex-shrink-0" />
                      <span><strong>Ability Enhancement Courses (AEC):</strong> English language comprehension, grammar, and communicative foundations.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 flex-shrink-0" />
                      <span><strong>Skill Enhancement Courses (SEC):</strong> Professional scientific writing, presentation techniques, and report drafting.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 flex-shrink-0" />
                      <span><strong>Language Courses (3 &amp; 2 Credits):</strong> Prescribed 3-credit and 2-credit modules across foundational semesters.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Official Nagaland University Full Syllabus Link */}
            <section className="p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-white/[0.08] hover:border-white/[0.14] transition-all shadow-xl space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1.5 max-w-2xl">
                  <span className="text-[11px] font-bold text-amber-400 uppercase tracking-widest block">
                    Central University Repository
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    Official Full Syllabus of Nagaland University
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Access the official, full syllabus repository for all undergraduate disciplines, multiple exit regulations, detailed credit allocation, and approved university ordinances on the official Nagaland University portal.
                  </p>
                </div>

                <a
                  href={syllabusPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 font-black text-xs tracking-wide shadow-lg shadow-amber-500/20 flex items-center gap-2 flex-shrink-0 transition-all cursor-pointer"
                >
                  <span>Open Official Full Syllabus</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="pt-3 border-t border-white/[0.06] flex items-center gap-2 text-xs text-slate-400">
                <span className="font-semibold text-slate-300">Official Portal Link:</span>
                <a
                  href={syllabusPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-400 hover:underline truncate"
                >
                  {syllabusPortalUrl}
                </a>
              </div>
            </section>
          </div>
        ) : (
          <>
            {/* 2. MIDDLE SECTION: LITTLE DETAILS OF THE DEPARTMENT */}
            <section className="p-6 sm:p-7 rounded-2xl bg-slate-900/40 border border-white/[0.08] shadow-lg space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-white/[0.06]">
                <div className="p-2 rounded-xl bg-blue-600/10 text-blue-400 border border-blue-500/20">
                  <Info className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-blue-400 uppercase tracking-widest block">
                    Department Overview
                  </span>
                  <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
                    About the Department
                  </h2>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {currentDept.overview}
              </p>

              <div className="pt-2">
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                  Affiliated Disciplines & Research Thrust:
                </span>
                <div className="flex flex-wrap gap-2">
                  {currentDept.disciplines.map((d, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-xl bg-white/[0.04] text-slate-200 text-xs font-medium border border-white/[0.08]"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            {/* 3. BOTTOM SECTION: SYLLABUS FOR THIS DEPARTMENT & ALL OTHER SYLLABI */}
            <section className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-white/[0.08]">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-widest block">
                      Curriculum & Syllabi
                    </span>
                    <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                      Syllabus for {currentDept.name}
                    </h2>
                  </div>
                </div>
              </div>

              {/* Department Specific Syllabus Card */}
              <div className="p-6 sm:p-7 rounded-2xl bg-gradient-to-br from-slate-900/80 to-blue-950/30 border border-blue-500/20 shadow-xl space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="px-2.5 py-0.5 rounded-md bg-blue-500/20 text-blue-300 font-mono text-[11px] font-bold border border-blue-500/30">
                      {syllabusInfo.code}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-white mt-1.5">
                      B.Sc. {currentDept.name.replace('Department of ', '')} Curriculum & Syllabus Framework
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {syllabusInfo.credits} • {syllabusInfo.duration}
                    </p>
                  </div>

                  {/* DIRECT VIEW SYLLABUS BUTTON(S) */}
                  <div className="flex items-center gap-2 flex-wrap">
                    {syllabusInfo.pdfOptions ? (
                      syllabusInfo.pdfOptions.map((opt, idx) => (
                        <a
                          key={idx}
                          href={opt.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-lg shadow-blue-600/30 flex items-center gap-2 transition-all cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>{opt.label}</span>
                          <ExternalLink className="w-3 h-3 text-blue-200" />
                        </a>
                      ))
                    ) : (
                      <a
                        href={syllabusInfo.directPdfUrl || syllabusPortalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-lg shadow-blue-600/30 flex items-center gap-2 transition-all cursor-pointer"
                      >
                        <FileText className="w-4 h-4" />
                        <span>View Syllabus</span>
                        <ExternalLink className="w-3.5 h-3.5 text-blue-200" />
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {syllabusInfo.summary}
                </p>

                {/* Key Papers Quick Preview */}
                <div className="pt-2 border-t border-white/[0.06] space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                    Core Course Papers (Semesters I to VIII):
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {syllabusInfo.keyPapers.slice(0, 4).map((paper, idx) => (
                      <div
                        key={idx}
                        className="p-2.5 rounded-xl bg-black/20 border border-white/[0.04] text-xs text-slate-300 flex items-center gap-2"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
                        <span className="truncate">{paper}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* ALL OTHER SYLLABUS CARD (LINK TO OFFICIAL NAGALAND UNIVERSITY PORTAL) */}
              <div className="p-6 sm:p-7 rounded-2xl bg-slate-900/60 border border-white/[0.08] hover:border-white/[0.14] transition-all shadow-xl space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1 max-w-2xl">
                    <span className="text-[11px] font-bold text-amber-400 uppercase tracking-widest block">
                      Central University Repository
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-white">
                      All Other Syllabi & Complete Nagaland University Syllabus Portal
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Access the official, full syllabus repository for all undergraduate disciplines, multiple exit regulations, detailed credit allocation, and approved university ordinances.
                    </p>
                  </div>

                  <a
                    href={syllabusPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 font-black text-xs tracking-wide shadow-lg shadow-amber-500/20 flex items-center gap-2 flex-shrink-0 transition-all"
                  >
                    <span>Open University Syllabus</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
};


