import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { initialSiteConfig } from '../../data/initialData';
import { ContactEntry, EmailEntry } from '../../types';
import { ArrowLeft, Phone, Mail, MapPin, User, Copy, Check, ShieldCheck } from 'lucide-react';
import { Breadcrumbs } from '../Breadcrumbs';

interface ContactViewProps {
  mode?: 'contact' | 'location' | 'important-contacts';
}

export const ContactView: React.FC<ContactViewProps> = ({ mode = 'contact' }) => {
  const { navigateBack, siteConfig, coordinator } = useData();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Dynamic Contact Numbers
  const contacts: ContactEntry[] = siteConfig?.contactsList && siteConfig.contactsList.length > 0
    ? siteConfig.contactsList
    : initialSiteConfig.contactsList || [
        { id: 'c-rep', role: 'Student Representative', phone: '+91 7047020490', subtitle: 'Student Leadership', category: 'student' },
        { id: 'c-inch', role: 'Centre Incharge / Co-ordinator', phone: coordinator?.contact || siteConfig?.officialPhone || '+91 9170707089', subtitle: 'Centre Leadership', category: 'coordinator' }
      ];

  // Dynamic Email IDs
  const emails: EmailEntry[] = siteConfig?.emailsList && siteConfig.emailsList.length > 0
    ? siteConfig.emailsList
    : initialSiteConfig.emailsList || [
        { id: 'e-off', label: 'Official Mail', email: siteConfig?.officialEmail || 'mdrc@nagalanduniversity.ac.in', subtitle: 'Institutional' },
        { id: 'e-oth', label: 'Other Mail', email: 'contact@mdrc.in', subtitle: 'General Inquiries' }
      ];

  // Dynamic Campus Address
  const campusAddress = siteConfig?.campusAddress || siteConfig?.campusLocation || initialSiteConfig.campusAddress || "MDRC Building , Nagaland University, Headquarters: Lumami, Zunheboto District, Nagaland — 798627, India";

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  // 1. LOCATION ONLY VIEW
  if (mode === 'location') {
    return (
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16">
        {/* Semantic Breadcrumbs */}
        <Breadcrumbs items={[{ label: 'Campus Location & Map' }]} />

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
          {contacts.map((contact, idx) => (
            <div
              key={contact.id || idx}
              className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.08] space-y-4 shadow-lg hover:border-teal-500/30 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400">
                  {idx % 2 === 0 ? <User className="w-5 h-5" /> : <ShieldCheck className="w-5 h-5" />}
                </div>
                <div>
                  <span className="text-[11px] font-bold text-teal-400 uppercase tracking-wider block">
                    {contact.subtitle || 'Official Contact'}
                  </span>
                  <h3 className="text-base font-bold text-white">{contact.role}</h3>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-black/20 border border-white/[0.04] flex items-center justify-between">
                <a
                  href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                  className="text-sm font-semibold text-white hover:text-teal-400 transition-colors flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-teal-400" />
                  <span>{contact.phone}</span>
                </a>
                <button
                  onClick={() => handleCopy(contact.phone, `ic-${contact.id || idx}`)}
                  className="p-1.5 rounded-lg hover:bg-white/[0.08] text-slate-400 hover:text-white transition-colors cursor-pointer"
                  title="Copy phone number"
                >
                  {copiedKey === `ic-${contact.id || idx}` ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 3. MAIN "CONTACT MDRC" VIEW
  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16">
      {/* Semantic Breadcrumbs */}
      <Breadcrumbs items={[{ label: mode === 'important-contacts' ? 'Important Contacts' : 'Contact MDRC' }]} />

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
            {contacts.map((contact, idx) => {
              const isEven = idx % 2 === 0;
              const badgeColor = isEven ? 'text-blue-400' : 'text-teal-400';
              const iconBg = isEven ? 'bg-blue-500/10 border-blue-500/20 text-blue-400' : 'bg-teal-500/10 border-teal-500/20 text-teal-400';
              const borderHover = isEven ? 'hover:border-blue-500/30' : 'hover:border-teal-500/30';
              const textHover = isEven ? 'hover:text-blue-400' : 'hover:text-teal-400';
              const phoneIconColor = isEven ? 'text-blue-400' : 'text-teal-400';

              return (
                <div
                  key={contact.id || idx}
                  className={`p-6 rounded-2xl bg-white/[0.03] border border-white/[0.08] space-y-4 shadow-lg ${borderHover} transition-all`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${iconBg}`}>
                      {isEven ? <User className="w-5 h-5" /> : <ShieldCheck className="w-5 h-5" />}
                    </div>
                    <div>
                      <span className={`text-[11px] font-bold ${badgeColor} uppercase tracking-wider block`}>
                        {contact.subtitle || 'Contact Person'}
                      </span>
                      <h3 className="text-base font-bold text-white">{contact.role}</h3>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-black/20 border border-white/[0.04] flex items-center justify-between">
                    <a
                      href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                      className={`text-sm font-semibold text-white ${textHover} transition-colors flex items-center gap-2`}
                    >
                      <Phone className={`w-4 h-4 ${phoneIconColor}`} />
                      <span>{contact.phone}</span>
                    </a>
                    <button
                      onClick={() => handleCopy(contact.phone, `main-c-${contact.id || idx}`)}
                      className="p-1.5 rounded-lg hover:bg-white/[0.08] text-slate-400 hover:text-white transition-colors cursor-pointer"
                      title="Copy phone number"
                    >
                      {copiedKey === `main-c-${contact.id || idx}` ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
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
            {emails.map((emailItem, idx) => {
              const isFirst = idx === 0;
              const badgeColor = isFirst ? 'text-blue-400' : 'text-indigo-400';
              const iconBg = isFirst ? 'bg-blue-500/10 border-blue-500/20 text-blue-400' : 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400';
              const borderHover = isFirst ? 'hover:border-blue-500/30' : 'hover:border-indigo-500/30';
              const textHover = isFirst ? 'hover:text-blue-400' : 'hover:text-indigo-400';
              const mailIconColor = isFirst ? 'text-blue-400' : 'text-indigo-400';

              return (
                <div
                  key={emailItem.id || idx}
                  className={`p-6 rounded-2xl bg-white/[0.03] border border-white/[0.08] space-y-4 shadow-lg ${borderHover} transition-all`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${iconBg}`}>
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className={`text-[11px] font-bold ${badgeColor} uppercase tracking-wider block`}>
                        {emailItem.subtitle || 'Official Mail'}
                      </span>
                      <h3 className="text-base font-bold text-white">{emailItem.label}</h3>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-black/20 border border-white/[0.04] flex items-center justify-between">
                    <a
                      href={`mailto:${emailItem.email}`}
                      className={`text-sm font-semibold text-white ${textHover} transition-colors flex items-center gap-2 break-all`}
                    >
                      <Mail className={`w-4 h-4 ${mailIconColor} flex-shrink-0`} />
                      <span className="truncate">{emailItem.email}</span>
                    </a>
                    <button
                      onClick={() => handleCopy(emailItem.email, `main-e-${emailItem.id || idx}`)}
                      className="p-1.5 rounded-lg hover:bg-white/[0.08] text-slate-400 hover:text-white transition-colors cursor-pointer flex-shrink-0 ml-2"
                      title="Copy email"
                    >
                      {copiedKey === `main-e-${emailItem.id || idx}` ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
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
                onClick={() => handleCopy(campusAddress, 'main-c-addr')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white px-3.5 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.08] transition-colors cursor-pointer self-start sm:self-auto flex-shrink-0"
              >
                {copiedKey === 'main-c-addr' ? (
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
