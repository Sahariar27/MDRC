import React, { useEffect } from 'react';
import { useData } from '../../context/DataContext';
import { ArrowLeft, ShieldCheck, Lock } from 'lucide-react';

export const PrivacyPolicyView: React.FC = () => {
  const { navigateBack } = useData();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16">
      {/* Back to Home Button */}
      <button
        id="btn-privacy-back-home"
        onClick={navigateBack}
        className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white mb-6 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Home</span>
      </button>

      {/* Page Header */}
      <div className="mb-8 pb-4 border-b border-white/[0.08]">
        <span className="text-xs font-bold text-blue-400 uppercase tracking-widest flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4" />
          <span>Institutional Transparency &amp; Compliance</span>
        </span>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white mt-1">
          Privacy Policy
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Multi-Disciplinary Research Centre (MDRC), Nagaland University
        </p>
      </div>

      {/* Main Privacy Policy Content */}
      <div className="p-6 sm:p-10 rounded-3xl bg-slate-900/70 border border-white/[0.08] shadow-2xl space-y-8">
        <div className="flex items-center gap-2 text-slate-300 pb-2 border-b border-white/[0.06]">
          <Lock className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
            Website Data &amp; Privacy Statement
          </span>
        </div>

        <div className="space-y-6 text-slate-200 text-sm sm:text-base leading-relaxed">
          <p>
            MDRC Department, Nagaland University website does not automatically capture any specific personal information from you (like name, phone number or e-mail address), that allows us to identify you individually. If you choose to provide us with your personal information, like names or addresses, when you visit our website, we use it only to fulfill your request for information.
          </p>

          <p>
            We do not sell or share any personally identifiable information volunteered on this site to any third party (public/private). Any information provided to this website will be protected from loss, misuse, unauthorized access or disclosure, alteration, or destruction.
          </p>

          <p>
            We gather certain information about the User, such as Internet protocol (IP) address, domain name, browser type, operating system, the date and time of the visit and the pages visited. We make no attempt to link these addresses with the identity of individuals visiting our site unless an attempt to damage the site has been detected.
          </p>
        </div>

        <div className="pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-400">
          <span>Official Portal: Multi-Disciplinary Research Centre (MDRC), Nagaland University</span>
          <span className="font-mono text-slate-500">HQ: Lumami, Zunheboto District</span>
        </div>
      </div>
    </div>
  );
};
