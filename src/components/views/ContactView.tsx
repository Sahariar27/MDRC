import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { ArrowLeft, Phone, Mail, MapPin, User, Copy, Check, ShieldCheck } from 'lucide-react';

interface ContactViewProps {
  mode?: 'contact' | 'location' | 'important-contacts';
}

export const ContactView: React.FC<ContactViewProps> = ({ mode = 'contact' }) => {
  const { navigateBack, siteConfig, coordinator } = useData();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const studentRepPhone = "+91 7047020490";
  const centreInchargePhone = coordinator?.contact || siteConfig?.officialPhone || "+91 9170707089";
  const officialMail = "mdrc@nagalanduniversity.ac.in";
  const otherMail = "contact@mdrc.in";
  const campusAddress = "MDRC Building , Nagaland University, Headquarters: Lumami, Zunheboto District, Nagaland — 798627, India";

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  // 1. LOCATION ONLY VIEW
  if (mode === 'location') {
    return (
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16">
        {/* Back Button */}
        <button
          onClick={navigateBack}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white mb-6 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </button>

        {/* Page Header */}
        <div className="mb-8 pb-4 border-b border-white/[0.08]">
          <span className="text-xs font-bold text-teal-400 uppercase tracking-widest">
            Institutional Location
          </span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white mt-1">
            Campus Location
          </h1>
        </div>

        {/* Location Card Only */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white/[0.03] border border-white/[0.08] relative overflow-hidden shadow-xl">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 flex-shrink-0">
              <MapPin className="w-6 h-6" />
            </div>
            <div className="space-y-2 flex-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-teal-400">
                Official Campus Address
              </span>
              <p className="text-base sm:text-lg text-white font-medium leading-relaxed">
                {campusAddress}
              </p>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-white/[0.06] flex items-center justify-end">
            <button
              onClick={() => handleCopy(campusAddress, 'loc')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white px-4 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] transition-colors cursor-pointer"
            >
              {copiedKey === 'loc' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Address Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Address</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 2. IMPORTANT CONTACTS ONLY VIEW
  if (mode === 'important-contacts') {
    return (
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16">
        {/* Back Button */}
        <button
          onClick={navigateBack}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white mb-6 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </button>

        {/* Page Header */}
        <div className="mb-8 pb-4 border-b border-white/[0.08]">
          <span className="text-xs font-bold text-teal-400 uppercase tracking-widest">
            Key Institutional Directory
          </span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white mt-1">
            Important Contacts
          </h1>
        </div>

        {/* Contacts Grid Only */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Student Representative */}
          <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.08] space-y-4 shadow-lg hover:border-teal-500/30 transition-all">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                <User className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-bold text-blue-400 uppercase tracking-wider block">
                  Student Representative
                </span>
                <h3 className="text-base font-bold text-white">Student Representative</h3>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-black/20 border border-white/[0.04] flex items-center justify-between">
              <a
                href={`tel:${studentRepPhone.replace(/\s+/g, '')}`}
                className="text-sm font-semibold text-white hover:text-blue-400 transition-colors flex items-center gap-2"
              >
                <Phone className="w-4 h-4 text-blue-400" />
                <span>{studentRepPhone}</span>
              </a>
              <button
                onClick={() => handleCopy(studentRepPhone, 'rep')}
                className="p-1.5 rounded-lg hover:bg-white/[0.08] text-slate-400 hover:text-white transition-colors cursor-pointer"
                title="Copy phone number"
              >
                {copiedKey === 'rep' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Centre Incharge / Co-ordinator */}
          <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.08] space-y-4 shadow-lg hover:border-teal-500/30 transition-all">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-bold text-teal-400 uppercase tracking-wider block">
                  Centre Leadership
                </span>
                <h3 className="text-base font-bold text-white">Centre Incharge / Co-ordinator</h3>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-black/20 border border-white/[0.04] flex items-center justify-between">
              <a
                href={`tel:${centreInchargePhone.replace(/\s+/g, '')}`}
                className="text-sm font-semibold text-white hover:text-teal-400 transition-colors flex items-center gap-2"
              >
                <Phone className="w-4 h-4 text-teal-400" />
                <span>{centreInchargePhone}</span>
              </a>
              <button
                onClick={() => handleCopy(centreInchargePhone, 'inch')}
                className="p-1.5 rounded-lg hover:bg-white/[0.08] text-slate-400 hover:text-white transition-colors cursor-pointer"
                title="Copy phone number"
              >
                {copiedKey === 'inch' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 3. MAIN "CONTACT MDRC" VIEW
  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16">
      {/* Back Button */}
      <button
        onClick={navigateBack}
        className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white mb-6 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Home</span>
      </button>

      {/* Page Header */}
      <div className="mb-8 pb-4 border-b border-white/[0.08]">
        <span className="text-xs font-bold text-teal-400 uppercase tracking-widest">
          Institutional Communication
        </span>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white mt-1">
          Contact MDRC
        </h1>
      </div>

      <div className="space-y-8">
        {/* SECTION 1: CONTACT NUMBERS (FIRST) */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-teal-400" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Contact Numbers
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Student Representative */}
            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.08] space-y-4 shadow-lg hover:border-blue-500/30 transition-all">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-blue-400 uppercase tracking-wider block">
                    Student Representative
                  </span>
                  <h3 className="text-base font-bold text-white">Student Representative</h3>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-black/20 border border-white/[0.04] flex items-center justify-between">
                <a
                  href={`tel:${studentRepPhone.replace(/\s+/g, '')}`}
                  className="text-sm font-semibold text-white hover:text-blue-400 transition-colors flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-blue-400" />
                  <span>{studentRepPhone}</span>
                </a>
                <button
                  onClick={() => handleCopy(studentRepPhone, 'c-rep')}
                  className="p-1.5 rounded-lg hover:bg-white/[0.08] text-slate-400 hover:text-white transition-colors cursor-pointer"
                  title="Copy phone number"
                >
                  {copiedKey === 'c-rep' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* Centre Incharge / Co-ordinator */}
            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.08] space-y-4 shadow-lg hover:border-teal-500/30 transition-all">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-teal-400 uppercase tracking-wider block">
                    Centre Leadership
                  </span>
                  <h3 className="text-base font-bold text-white">Centre Incharge / Co-ordinator</h3>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-black/20 border border-white/[0.04] flex items-center justify-between">
                <a
                  href={`tel:${centreInchargePhone.replace(/\s+/g, '')}`}
                  className="text-sm font-semibold text-white hover:text-teal-400 transition-colors flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-teal-400" />
                  <span>{centreInchargePhone}</span>
                </a>
                <button
                  onClick={() => handleCopy(centreInchargePhone, 'c-inch')}
                  className="p-1.5 rounded-lg hover:bg-white/[0.08] text-slate-400 hover:text-white transition-colors cursor-pointer"
                  title="Copy phone number"
                >
                  {copiedKey === 'c-inch' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 2: EMAIL (THEN) */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-blue-400" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Email Addresses
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Official Mail */}
            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.08] space-y-4 shadow-lg hover:border-blue-500/30 transition-all">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-blue-400 uppercase tracking-wider block">
                    Institutional
                  </span>
                  <h3 className="text-base font-bold text-white">Official Mail</h3>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-black/20 border border-white/[0.04] flex items-center justify-between">
                <a
                  href={`mailto:${officialMail}`}
                  className="text-sm font-semibold text-white hover:text-blue-400 transition-colors flex items-center gap-2 break-all"
                >
                  <Mail className="w-4 h-4 text-blue-400 flex-shrink-0" />
                  <span className="truncate">{officialMail}</span>
                </a>
                <button
                  onClick={() => handleCopy(officialMail, 'c-offmail')}
                  className="p-1.5 rounded-lg hover:bg-white/[0.08] text-slate-400 hover:text-white transition-colors cursor-pointer flex-shrink-0 ml-2"
                  title="Copy email"
                >
                  {copiedKey === 'c-offmail' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* Other Mail */}
            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.08] space-y-4 shadow-lg hover:border-blue-500/30 transition-all">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-indigo-400 uppercase tracking-wider block">
                    General Inquiries
                  </span>
                  <h3 className="text-base font-bold text-white">Other Mail</h3>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-black/20 border border-white/[0.04] flex items-center justify-between">
                <a
                  href={`mailto:${otherMail}`}
                  className="text-sm font-semibold text-white hover:text-indigo-400 transition-colors flex items-center gap-2 break-all"
                >
                  <Mail className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                  <span className="truncate">{otherMail}</span>
                </a>
                <button
                  onClick={() => handleCopy(otherMail, 'c-othmail')}
                  className="p-1.5 rounded-lg hover:bg-white/[0.08] text-slate-400 hover:text-white transition-colors cursor-pointer flex-shrink-0 ml-2"
                  title="Copy email"
                >
                  {copiedKey === 'c-othmail' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 3: ADDRESS OF THE CAMPUS (THEN) */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Address of the Campus
            </span>
          </div>

          <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.08] space-y-4 shadow-lg hover:border-emerald-500/30 transition-all">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider block">
                  Campus Headquarters
                </span>
                <h3 className="text-base font-bold text-white">MDRC Building</h3>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-black/20 border border-white/[0.04] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-sm font-semibold text-white leading-relaxed">
                {campusAddress}
              </p>
              <button
                onClick={() => handleCopy(campusAddress, 'c-addr')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white px-3.5 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.08] transition-colors cursor-pointer self-start sm:self-auto flex-shrink-0"
              >
                {copiedKey === 'c-addr' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
