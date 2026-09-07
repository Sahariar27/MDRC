import React from 'react';
import { useData } from '../../context/DataContext';
import { ActiveView } from '../../types';
import { ArrowLeft, Info, ExternalLink, Download, FileText } from 'lucide-react';
import { FormsSection } from './FormsSection';

interface GeneralPageViewProps {
  viewType?: 'research' | 'admissions' | 'downloads' | 'gallery' | 'contact' | 'academics' | 'facilities' | string;
  viewKey?: string;
}

export const GeneralPageView: React.FC<GeneralPageViewProps> = ({ viewType, viewKey }) => {
  const { siteConfig, setActiveView, downloads } = useData();

  const activeKey = (viewType || viewKey || 'research') as string;

  const otherDownloads = downloads.filter(d => !d.id.startsWith('form-'));

  const viewConfigs: Record<string, { tag: string; title: string; subtitle: string; notice: string; sections: { title: string; desc: string }[] }> = {
    facilities: {
      tag: "Infrastructure & Resources",
      title: "MDRC Infrastructure & Facilities",
      subtitle: "State-of-the-art research instrumentation, high-performance computing, and student amenities.",
      notice: "Central Instrumentation Facility (CIF) slots and laboratory spaces are allocated based on approved research protocols and scheduled requisitions.",
      sections: [
        {
          title: "Central Instrumentation Facility (CIF)",
          desc: "Equipped with advanced analytical instrumentation including UV-Vis and FTIR Spectrophotometers, High-Performance Liquid Chromatography (HPLC), Gas Chromatography-Mass Spectrometry (GC-MS), and Atomic Absorption Spectrophotometry for interdisciplinary chemical and biological characterization."
        },
        {
          title: "Advanced Computing & IT Infrastructure",
          desc: "Dedicated computing clusters, high-speed campus fiber backbone (NKN), computational biology software environments, and scientific data processing suites accessible to enrolled scholars and faculty."
        },
        {
          title: "Interdisciplinary Wet & Dry Laboratories",
          desc: "Specialized laboratories for plant tissue culture, molecular genetics, materials synthesis, precision electronics, and ecological sample processing adhering to rigorous institutional safety standards."
        },
        {
          title: "MDRC Central Library & Reading Room",
          desc: "Comprehensive repository of core disciplinary textbooks, international peer-reviewed journals, e-resource terminals (INFLIBNET / UGC-eShodhSindhu), and collaborative research study cubicles."
        }
      ]
    },
    research: {
      tag: "Research & Development",
      title: "Research Initiatives & Facilities",
      subtitle: "Interdisciplinary research projects, publications, and state-of-the-art analytical equipment.",
      notice: "Research projects and publication indexes are maintained dynamically. Submissions and project notifications will appear as approved by the Centre Board.",
      sections: [
        {
          title: "Research Facilities & Equipment",
          desc: "Central Instrumentation Facility (CIF), High-Performance Computational Cluster, and Bio-resource Laboratories accessible to interdepartmental researchers upon approval."
        },
        {
          title: "Collaborative Partnerships",
          desc: "Linkages with national research institutes, DST-funded programmes, and academic consortia across India."
        },
        {
          title: "Project Proposals & Grants",
          desc: "Faculty members and research fellows are notified periodically regarding University Seed Grants and extramural funding opportunities."
        }
      ]
    },
    admissions: {
      tag: "Enrolment & Programmes",
      title: "Admissions 2026–2027",
      subtitle: "Official guidelines, eligibility criteria, and fee frameworks for multidisciplinary programmes.",
      notice: "Admissions are governed by Nagaland University Central Admission Regulations and National Education Policy (NEP) guidelines.",
      sections: [
        {
          title: "Programmes Offered",
          desc: "B.Sc. (Honours) 3-Year Degree Programme and B.Sc. (Honours with Research) 4-Year Advanced Track with Direct Ph.D. Pathways across all 5 science disciplines (Botany, Chemistry, Mathematics, Physics, Zoology)."
        },
        {
          title: "Eligibility Criteria",
          desc: "Higher Secondary (10+2) in Science stream or equivalent with prescribed minimum percentage from a recognized board."
        },
        {
          title: "Application Procedure",
          desc: "Online submission via Nagaland University admission portal, followed by merit verification at the MDRC Centre Office."
        }
      ]
    },
    downloads: {
      tag: "Official University Forms",
      title: "Downloads & Institutional Forms",
      subtitle: "Official university application formats, library cards, hostel forms, and ID cards.",
      notice: "All official formats must be submitted with proper departmental endorsement where required.",
      sections: [
        {
          title: "Academic Prospectus & Guidelines",
          desc: "Comprehensive handbook containing curriculum regulations, code of conduct, and evaluation criteria."
        },
        {
          title: "Laboratory Access & Requisition Forms",
          desc: "Instrument slot reservation requisition, chemical safety acknowledgement, and sample submission receipts."
        },
        {
          title: "Scholar Representation & Leave Forms",
          desc: "Standardized applications for research leave, conference attendance sponsorship, and library clearance."
        }
      ]
    },
    forms: {
      tag: "Official University Forms",
      title: "Downloads & Institutional Forms",
      subtitle: "Official university application formats, library cards, hostel forms, and ID cards.",
      notice: "All official formats must be submitted with proper departmental endorsement where required.",
      sections: []
    },
    gallery: {
      tag: "Visual Documentation",
      title: "Centre Gallery",
      subtitle: "Photographic and video documentation of MDRC facilities, academic conferences, and field expeditions.",
      notice: "Media archives are updated following official institutional symposiums and workshops.",
      sections: [
        {
          title: "Central Laboratories & Instrumentation",
          desc: "Documentary records of high-precision analytical equipment and research spaces."
        },
        {
          title: "Symposiums & Academic Workshops",
          desc: "Proceedings and visual documentation of interdisciplinary faculty seminars."
        }
      ]
    },
    contact: {
      tag: "Institutional Communication",
      title: "Contact MDRC",
      subtitle: "Official administrative desk, postal coordinates, and grievance routing.",
      notice: "For official academic transcripts or verification, please contact the Nagaland University Examination Branch.",
      sections: [
        {
          title: "Headquarters & Campus Location",
          desc: siteConfig.campusLocation
        },
        {
          title: "Electronic Correspondence",
          desc: `Official Email: ${siteConfig.officialEmail}`
        },
        {
          title: "Direct Administrative Line",
          desc: `Phone: ${siteConfig.officialPhone}`
        }
      ]
    },
    academics: {
      tag: "National Education Policy (NEP 2020) Framework",
      title: "Academic Structure, Programmes & Curriculum",
      subtitle: "Four-Year Undergraduate Programmes (FYUGP) in core science disciplines at MDRC, Nagaland University.",
      notice: "All curricula, credit frameworks, and multiple entry-exit options conform strictly to the National Education Policy (NEP 2020) and are approved by the Academic Council of Nagaland University.",
      sections: [
        {
          title: "NEP 2020 Multiple Entry & Exit Options (Undergraduate Science)",
          desc: "Under the NEP FYUGP guidelines, students enjoy multiple certified exit and re-entry options:\n• 1-Year Exit (Semesters I & II): Undergraduate Certificate in Science (40 credits + 4-credit summer vocational internship). Re-entry permitted within 3 years.\n• 2-Year Exit (Semesters III & IV): Undergraduate Diploma in Science (80 credits + 4-credit summer internship). Re-entry permitted within 3 years.\n• 3-Year Completion (Semesters V & VI): B.Sc. (Honours) Degree (120 credits); fully eligible for standard 2-Year Master's (M.Sc.) and competitive examinations.\n• 4-Year Research Completion (Semesters VII & VIII): B.Sc. (Honours with Research) Degree (160 credits); requires > 7.0 CGPA, includes a 12-credit research dissertation, and qualifies for direct Ph.D. admission under UGC regulations."
        },
        {
          title: "B.Sc. (Honours) — 3-Year Course Details",
          desc: "The standard 3-Year undergraduate degree programme spans Semesters I through VI with 120 total credits:\n• Core Curriculum: Disciplinary Major Courses (DSC), Minor Science Electives (DSE), Ability Enhancement Courses (AEC - English, Environmental Studies), Skill Enhancement Courses (SEC), Value-Added Courses (VAC), and comprehensive laboratory practicals.\n• Summer Internship: 4-credit vocational immersion at the end of Semester IV/VI.\n• Award: B.Sc. (Honours) Degree in the chosen discipline.\n• Progression: Direct eligibility for conventional 2-Year M.Sc. programmes and all national/state civil service and graduate employment examinations."
        },
        {
          title: "B.Sc. (Honours with Research) — 4-Year Details & Direct Ph.D. Pathways",
          desc: "The advanced 4th-Year research stream is open strictly to students completing 3 years with a CGPA > 7.0 (>= 7.5 CGPA aggregate):\n• Research Project & Dissertation (12 Credits): Conducted under faculty mentorship at MDRC's Central Instrumentation Facility (CIF) followed by an oral thesis defense.\n• Advanced Electives & Methodology (28 Credits): Specialised disciplinary topics, experimental design, scientific computing, and academic colloquia.\n• Direct Ph.D. Eligibility (UGC Guidelines): Under UGC FYUGP regulations, graduates with a 4-year B.Sc. (Honours with Research) degree are directly eligible for admission to doctoral (Ph.D.) programmes without completing a Master's degree.\n• Fellowship & 1-Year M.Sc.: Direct eligibility to sit for UGC-CSIR NET JRF exams, or complete an accelerated 1-year Master's degree."
        },
        {
          title: "Undergraduate Programmes: Details of All 5 Disciplines",
          desc: "MDRC offers programmes across five core science departments: 1. Dept. of Botany (Plant diversity, Himalayan floristics, ethnobotany & ecology), 2. Dept. of Chemistry (Organic synthesis, green chemistry, materials & spectroscopy), 3. Dept. of Mathematics (Calculus, differential equations, modeling & statistics), 4. Dept. of Physics (Condensed matter, solid-state ionics, energy materials & electronics), and 5. Dept. of Zoology (Faunal biodiversity of Northeast India, genetics, animal physiology & soil biology)."
        }
      ]
    }
  };

  const current = viewConfigs[activeKey] || viewConfigs.research;

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16">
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
      <div className="mb-8 pb-4 border-b border-white/[0.08]">
        <div>
          <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">
            {current.tag}
          </span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white mt-1">
            {current.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            {current.subtitle}
          </p>
        </div>
      </div>

      {/* Official Notice Box */}
      <div className="p-4 sm:p-5 rounded-2xl bg-blue-500/[0.06] border border-blue-500/20 mb-8 flex items-start gap-3">
        <Info className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm text-blue-200/90 leading-relaxed">
          {current.notice}
        </p>
      </div>

      {/* Content Sections */}
      {activeKey === 'downloads' || activeKey === 'forms' ? (
        <div className="space-y-10">
          <FormsSection />

          {/* Additional Institutional Documents */}
          {otherDownloads.length > 0 && (
            <div className="pt-6 border-t border-white/[0.08] space-y-4">
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight border-b border-white/[0.08] pb-2">
                Additional Institutional Documents
              </h3>
              <ul className="space-y-3.5 pl-1">
                {otherDownloads.map(doc => (
                  <li key={doc.id} className="flex items-start gap-3.5 group">
                    <span className="text-slate-400 group-hover:text-blue-400 text-base sm:text-lg select-none leading-relaxed">
                      •
                    </span>
                    {doc.fileUrl ? (
                      <a
                        href={doc.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-base sm:text-lg text-white hover:text-blue-300 underline underline-offset-4 decoration-white/60 hover:decoration-blue-300 transition-colors leading-relaxed"
                      >
                        {doc.title}
                      </a>
                    ) : (
                      <span className="text-base sm:text-lg text-white leading-relaxed">
                        {doc.title}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-5 mb-10">
          {current.sections.map((sec, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-slate-900/40 border border-white/[0.08] hover:border-white/[0.12] transition-all shadow-lg"
            >
              <h3 className="text-base sm:text-lg font-bold text-white tracking-tight mb-2 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                {sec.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pl-3.5 border-l border-white/10">
                {sec.desc}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Contact Quick Link if not on contact page */}
      {viewType === 'academics' && (
        <div className="p-6 rounded-2xl bg-blue-950/20 border border-blue-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <ExternalLink className="w-4 h-4 text-blue-400" />
              Official NEP FYUGP Syllabus Portal
            </h4>
            <p className="text-xs text-slate-300 mt-1">
              Access the approved Nagaland University NEP FYUGP course schemes and syllabi across semesters.
            </p>
          </div>
          <a
            href="https://nagalanduniversity.ac.in/links/page/dynp-nep-fyugp-syllabus"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-md shadow-blue-600/20 whitespace-nowrap flex items-center gap-1.5"
          >
            <span>Open Syllabus Portal</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      )}

      {viewType === 'contact' && (
        <div className="p-6 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 text-center space-y-3">
          <h4 className="text-sm font-bold text-white">Have a specific question or grievance?</h4>
          <p className="text-xs text-slate-300">
            Submit a confidential grievance or inquiry via our dedicated grievance cell.
          </p>
          <button
            onClick={() => setActiveView('grievances')}
            className="px-5 py-2.5 rounded-xl bg-emerald-600/30 hover:bg-emerald-600/50 border border-emerald-500/40 text-emerald-200 text-xs font-semibold transition-colors"
          >
            Open Grievance Form
          </button>
        </div>
      )}
    </div>
  );
};
