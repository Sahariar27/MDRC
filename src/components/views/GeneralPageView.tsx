import React from 'react';
import { useData } from '../../context/DataContext';
import { ActiveView } from '../../types';
import { ArrowLeft, SlidersHorizontal, Info, ShieldCheck, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

interface GeneralPageViewProps {
  viewType: 'research' | 'admissions' | 'downloads' | 'gallery' | 'contact' | 'academics';
}

export const GeneralPageView: React.FC<GeneralPageViewProps> = ({ viewType }) => {
  const { siteConfig, setActiveView } = useData();

  const viewConfigs = {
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
          desc: "B.Sc. (Honours) and B.Sc. (Honours with Research) multidisciplinary academic streams."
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
      tag: "Official Documents",
      title: "Downloads & Institutional Forms",
      subtitle: "Academic prospectuses, application formats, laboratory safety regulations, and official circulars.",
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
      tag: "Academic Framework",
      title: "Academics at MDRC",
      subtitle: "Undergraduate curriculum, credit frameworks, and evaluation structures.",
      notice: "Curricula are approved by the Academic Council of Nagaland University.",
      sections: [
        {
          title: "Multidisciplinary Philosophy",
          desc: "Fostering creative intersection between fundamental physical sciences, biological sciences, and regional knowledge domains."
        },
        {
          title: "Undergraduate Programmes",
          desc: "Rigorous 3-year B.Sc. (Honours) and 4-year B.Sc. (Honours with Research) programmes."
        }
      ]
    }
  };

  const current = viewConfigs[viewType] || viewConfigs.research;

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

      {/* Contact Quick Link if not on contact page */}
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
