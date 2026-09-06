import React from 'react';
import { useData } from '../context/DataContext';
import { Mail, Phone, MapPin, Shield, SlidersHorizontal, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  const { siteConfig, setActiveView } = useData();

  const handleLink = (view: any) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer 
      id="mdrc-footer" 
      className="w-full bg-[#05070b] border-t border-white/[0.08] text-slate-400 text-xs mt-auto relative z-10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 sm:gap-10 mb-12">
          {/* Col 1: Identity */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-full bg-white p-0.5 ring-1 ring-white/20 overflow-hidden flex-shrink-0 flex items-center justify-center shadow-sm">
                <img
                  src="/assets/img/mdrc-logo.png"
                  alt="Nagaland University MDRC Logo"
                  className="w-full h-full object-contain rounded-full"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h3 className="text-white font-bold text-base tracking-tight">MDRC</h3>
                <p className="text-[11px] text-slate-400 font-medium uppercase tracking-wider">
                  Multi-Disciplinary Research Centre
                </p>
              </div>
            </div>

            <p className="text-slate-300 text-xs font-semibold tracking-wide">
              {siteConfig.universityName}
            </p>

            <p className="text-slate-400 text-xs leading-relaxed max-w-md">
              Established to foster interdisciplinary research, innovation, and cutting-edge science and technology applications across departments.
            </p>

            {/* Official Contact Info */}
            <div className="pt-2 space-y-2 text-slate-400 text-xs">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-slate-500 mt-0.5 flex-shrink-0" />
                <span>{siteConfig.campusLocation}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
                <a 
                  href={`mailto:${siteConfig.officialEmail}`}
                  className="hover:text-blue-400 transition-colors"
                >
                  {siteConfig.officialEmail}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
                <span>{siteConfig.officialPhone}</span>
              </div>
            </div>
          </div>

          {/* Col 2: Important Links */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider">
              Important Links
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button 
                  onClick={() => handleLink('home')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About MDRC
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLink('academics')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Academics
                </button>
              </li>
              <li>
                <a
                  href={siteConfig?.syllabusUrl || 'https://nagalanduniversity.ac.in/links/page/dynp-nep-fyugp-syllabus'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  <span>FYUGP Syllabus</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
              <li>
                <button 
                  onClick={() => handleLink('faculty')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Faculty
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLink('admissions')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Admissions
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLink('home')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  News & Notices
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLink('downloads')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Downloads
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLink('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Institutional Affiliation & Administration */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider">
              Institutional
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a 
                  href="https://nagalanduniversity.ac.in" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  <span>Nagaland University Official</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
              <li>
                <a 
                  href={siteConfig.universityUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  <span>University Genesis</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
              <li>
                <button 
                  onClick={() => handleLink('coordinator')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Coordinator's Desk
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLink('grievances')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Grievance Redressal
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLink('payment-portal')}
                  className="text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer font-medium"
                >
                  Fee Payment Portal
                </button>
              </li>
              <li className="pt-2">
                <button 
                  onClick={() => handleLink('admin')}
                  className="inline-flex items-center gap-1 text-slate-500 hover:text-blue-400 transition-colors cursor-pointer text-[11px]"
                >
                  <Shield className="w-3 h-3" />
                  <span>Admin Console</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Baseline: Legal & Standards */}
        <div className="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>© {new Date().getFullYear()} MDRC, Nagaland University. All rights reserved.</span>
            <span className="hidden sm:inline text-slate-700">|</span>
            <button 
              onClick={() => handleLink('contact')}
              className="hover:text-slate-200 transition-colors"
            >
              Privacy Policy
            </button>
            <button 
              onClick={() => handleLink('contact')}
              className="hover:text-slate-200 transition-colors"
            >
              Accessibility
            </button>
            <button 
              onClick={() => handleLink('home')}
              className="hover:text-slate-200 transition-colors"
            >
              Sitemap
            </button>
          </div>

          <div className="text-slate-400 font-mono text-[10px]">
            <span>HQ: Lumami • Nagaland, India</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
