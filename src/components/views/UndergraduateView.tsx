import React from 'react';
import { useData } from '../../context/DataContext';
import { 
  ArrowLeft, 
  Layers, 
  ExternalLink,
  BookOpen
} from 'lucide-react';

export const UndergraduateView: React.FC = () => {
  const { setActiveView } = useData();

  // All 5 Academic Disciplines
  const scienceDisciplines = [
    {
      id: 'botany',
      name: 'B.Sc. in Botany',
      department: 'Department of Botany',
      code: 'BOT',
      color: 'text-emerald-400',
      tag: 'Plant Sciences & Himalayan Ecology',
      overview: 'Study of plant diversity, floristic surveys of Nagaland, ethnobotany, plant physiology, tissue culture, molecular genetics, and ecological conservation.',
      keyAreas: ['Plant Taxonomy & Floristics', 'Ethnobotany of Nagaland', 'Plant Physiology & Genetics', 'Ecology & Biodiversity Conservation'],
      practicalFocus: 'Field excursions, herbarium curation, micro-propagation, and plant secondary metabolite extraction.',
      syllabusUrl: 'https://nagalanduniversity.ac.in/file/documents/bFiwfTBJ9MajRWx79UbbFP0A4Vc22iizxhI6AY57.pdf'
    },
    {
      id: 'chemistry',
      name: 'B.Sc. in Chemistry',
      department: 'Department of Chemistry',
      code: 'CHEM',
      color: 'text-blue-400',
      tag: 'Chemical Sciences & Modern Materials',
      overview: 'Comprehensive training in organic synthesis, coordination chemistry, thermodynamics, quantum mechanics, spectroscopy, and materials characterization.',
      keyAreas: ['Organic Reaction Mechanisms', 'Coordination & Bio-inorganic Chemistry', 'Thermodynamics & Quantum Chemistry', 'Spectroscopic Techniques (UV, IR, NMR)'],
      practicalFocus: 'Volumetric and gravimetric analysis, organic synthesis, spectrophotometric assays, and chromatography.',
      syllabusUrl: 'https://nagalanduniversity.ac.in/file/documents/yrQ4T6T5MQlfaE8kO9aInd3x0SNKfB3oRK3EH8T0.pdf'
    },
    {
      id: 'mathematics',
      name: 'B.Sc. in Mathematics',
      department: 'Department of Mathematics',
      code: 'MATH',
      color: 'text-amber-400',
      tag: 'Mathematical & Computational Sciences',
      overview: 'Rigorous foundation in abstract algebra, real & complex analysis, differential equations, mathematical modeling, numerical analysis, and statistics.',
      keyAreas: ['Calculus & Differential Equations', 'Linear Algebra & Abstract Algebra', 'Mathematical Modeling & Statistics', 'Numerical Analysis & Programming'],
      practicalFocus: 'Computational mathematics, statistical computing using Python/MATLAB, and data-driven modeling.',
      syllabusUrl: 'https://nagalanduniversity.ac.in/file/documents/sejGvtXxbCeGpmVfCm2XmxAM30TvlGaL2nnu69aV.pdf'
    },
    {
      id: 'physics',
      name: 'B.Sc. in Physics',
      department: 'Department of Physics',
      code: 'PHYS',
      color: 'text-cyan-400',
      tag: 'Physical, Materials & Device Sciences',
      overview: 'In-depth exploration of classical mechanics, electrodynamics, quantum mechanics, solid-state physics, optical physics, electronics, and semiconductor devices.',
      keyAreas: ['Classical & Quantum Mechanics', 'Electrodynamics & Optics', 'Solid State Physics & Materials', 'Digital Electronics & Instrumentation'],
      practicalFocus: 'Thin-film preparation, electrochemical impedance measurements, optical spectrometry, and semiconductor testing.',
      syllabusUrl: 'https://nagalanduniversity.ac.in/file/documents/mEkp670QBClZoNkuHs2kI2ipI0jJ4OD1kzELYDqy.pdf'
    },
    {
      id: 'zoology',
      name: 'B.Sc. in Zoology',
      department: 'Department of Zoology',
      code: 'ZOOL',
      color: 'text-purple-400',
      tag: 'Animal Biology, Physiology & Biodiversity',
      overview: 'Exploration of faunal diversity of Northeast India, animal physiology, cell biology, genetics, evolutionary biology, entomology, and soil ecology.',
      keyAreas: ['Faunal Biodiversity of Nagaland', 'Animal Physiology & Biochemistry', 'Genetics & Molecular Biology', 'Ecology, Entomology & Soil Biology'],
      practicalFocus: 'Specimen preparation and taxonomy, histological sectioning & staining, ecological sampling, and physiological tests.',
      syllabusUrl: 'https://nagalanduniversity.ac.in/file/documents/XAhXSJdi5Eo11TtjbTE7wlboNSHDHgeA9xE9ePI7.pdf'
    }
  ];

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16 animate-fadeIn">
      {/* Back Button */}
      <button
        id="btn-back-home-undergraduate"
        onClick={() => {
          setActiveView('home');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white mb-6 px-3.5 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] transition-all cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Home</span>
      </button>

      {/* Clean Direct Header */}
      <div className="mb-8 pb-5 border-b border-white/[0.08]">
        <div className="flex items-center gap-2 mb-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">
            Nagaland University • NEP FYUGP
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
          Undergraduate Programmes
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-2">
          All 5 Science Disciplines offered at Multidisciplinary Research Centre (MDRC).
        </p>
      </div>

      {/* The 5 Disciplines Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {scienceDisciplines.map((prog) => (
          <div
            key={prog.id}
            id={`card-discipline-${prog.id}`}
            className="p-6 rounded-2xl bg-slate-900/60 border border-white/[0.08] hover:border-white/[0.16] transition-all shadow-xl flex flex-col justify-between"
          >
            <div className="space-y-3.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                    {prog.department}
                  </span>
                  <h2 className={`text-lg sm:text-xl font-bold ${prog.color} mt-0.5`}>
                    {prog.name}
                  </h2>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-white/[0.05] text-slate-200 font-mono text-xs font-bold border border-white/10">
                  {prog.code}
                </span>
              </div>

              <div className="text-[11px] font-medium text-slate-400 bg-white/[0.02] px-3 py-1 rounded-lg border border-white/[0.04]">
                {prog.tag}
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                {prog.overview}
              </p>

              {/* Core Thematic Modules */}
              <div className="space-y-1.5 pt-1">
                <strong className="text-xs text-white block">Core Thematic Modules:</strong>
                <div className="flex flex-wrap gap-1.5">
                  {prog.keyAreas.map((area, aidx) => (
                    <span
                      key={aidx}
                      className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.06] text-[11px] text-slate-300"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              {/* Practical Focus */}
              <div className="p-3 rounded-xl bg-black/30 border border-white/[0.04] text-[11px] text-slate-400 leading-relaxed">
                <strong className="text-slate-200">Practical & Laboratory Focus:</strong> {prog.practicalFocus}
              </div>
            </div>

            <div className="mt-5 pt-3.5 border-t border-white/[0.06] flex items-center justify-between">
              <span className="text-xs text-slate-400 font-medium">Tracks: 3-Yr Hons / 4-Yr Research</span>
              <a
                id={`btn-syllabus-${prog.id}`}
                href={prog.syllabusUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/20 px-3 py-1.5 rounded-lg border border-emerald-500/20 transition-all cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>View Syllabus</span>
                <ExternalLink className="w-3 h-3 opacity-80" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
