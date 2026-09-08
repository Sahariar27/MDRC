import React from 'react';
import { useData } from '../context/DataContext';
import { Mail, Phone, MapPin, SlidersHorizontal, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  const { siteConfig, navigateTo } = useData();

  const handleLink = (view: any) => {
    navigateTo(view);
    if (view === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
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
                  alt="Multidisciplinary Research Centre (MDRC), Nagaland University Logo"
                  width="36"
                  height="36"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain rounded-full"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h3 className="text-white font-bold text-base tracking-tight">MDRC</h3>
                <p className="text-[11px] text-slate-400 font-medium uppercase tracking-wider">
                  Multidisciplinary Research Centre (MDRC NU)
                </p>
              </div>
            </div>

            <p className="text-slate-300 text-xs font-semibold tracking-wide">
              {siteConfig.universityName} (NU MDRC)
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
                  onClick={() => handleLink('about')}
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
                  onClick={() => handleLink('admission-guidelines')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Admissions
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLink('news')}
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
            </ul>
          </div>
        </div>

        {/* Bottom Baseline: Legal & Standards */}
        <div className="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-y-2 sm:gap-x-6 w-full sm:w-auto text-center sm:text-left">
            <span>© {new Date().getFullYear()} MDRC, Nagaland University (MDRC NU). All rights reserved.</span>
            <span className="hidden sm:inline text-slate-700" aria-hidden="true">|</span>
            <button 
              id="footer-btn-privacy-policy"
              onClick={() => handleLink('privacy-policy')}
              className="hover:text-slate-200 transition-colors cursor-pointer underline-offset-4 hover:underline mx-auto sm:mx-0 py-0.5"
            >
              Privacy Policy
            </button>
          </div>

          <div className="text-slate-400 font-mono text-[10px] text-center sm:text-right w-full sm:w-auto">
            <span>HQ: Lumami • Nagaland, India</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
