import React, { useState, useEffect } from 'react';
import { useData } from '../../context/DataContext';
import {
  Building2,
  ExternalLink,
  BookOpen,
  CreditCard,
  Phone,
  Mail,
  MapPin,
  Check,
  Eye,
  EyeOff,
  SlidersHorizontal,
  Info,
  Share2,
  Facebook,
  Youtube,
  Instagram
} from 'lucide-react';

interface GeneralSettingsManagerProps {
  showNotification: (msg: string) => void;
}

export const GeneralSettingsManager: React.FC<GeneralSettingsManagerProps> = ({ showNotification }) => {
  const {
    siteConfig,
    updateSiteConfig,
    paymentPortal,
    updatePaymentPortal,
    library,
    updateLibrary
  } = useData();

  // About MDRC
  const [aboutP1, setAboutP1] = useState(siteConfig?.aboutP1 || '');
  const [aboutP2, setAboutP2] = useState(siteConfig?.aboutP2 || '');

  // University Details
  const [uniName, setUniName] = useState(siteConfig?.universityName || 'Nagaland University (A Central University)');
  const [uniUrl, setUniUrl] = useState(siteConfig?.universityUrl || 'https://nagalanduniversity.ac.in');
  const [uniGenesisUrl, setUniGenesisUrl] = useState(siteConfig?.universityGenesisUrl || 'https://nagalanduniversity.ac.in/genesis');
  const [syllabusUrl, setSyllabusUrl] = useState(siteConfig?.syllabusUrl || 'https://nagalanduniversity.ac.in/links/page/dynp-nep-fyugp-syllabus');

  // Contact Details
  const [email, setEmail] = useState(siteConfig?.officialEmail || siteConfig?.contactEmail || 'mdrc@nagalanduniversity.ac.in');
  const [phone, setPhone] = useState(siteConfig?.officialPhone || siteConfig?.contactPhone || '+91 (369) 2268271');
  const [location, setLocation] = useState(siteConfig?.campusLocation || 'Lumami, Zunheboto District, Nagaland — 798627');
  const [footerText, setFooterText] = useState(siteConfig?.footerText || '© 2026 Multi-Disciplinary Research Centre (MDRC), Nagaland University.');

  // Social Links
  const [facebookUrl, setFacebookUrl] = useState(siteConfig?.socialLinks?.facebook || '');
  const [twitterUrl, setTwitterUrl] = useState(siteConfig?.socialLinks?.twitter || '');
  const [youtubeUrl, setYoutubeUrl] = useState(siteConfig?.socialLinks?.youtube || '');
  const [instagramUrl, setInstagramUrl] = useState(siteConfig?.socialLinks?.instagram || '');

  // Payment Portal
  const [sbiUrl, setSbiUrl] = useState(paymentPortal?.portalUrl || paymentPortal?.sbiCollectUrl || '');
  const [accountName, setAccountName] = useState(paymentPortal?.bankName || paymentPortal?.accountName || 'State Bank of India');
  const [accountNumber, setAccountNumber] = useState(paymentPortal?.accountNumber || '');
  const [ifsc, setIfsc] = useState(paymentPortal?.ifscCode || '');
  const [bankBranch, setBankBranch] = useState(paymentPortal?.bankName || paymentPortal?.bankBranch || 'State Bank of India');
  const [payInstructions, setPayInstructions] = useState(paymentPortal?.description || paymentPortal?.instructions || '');

  // Library
  const [libTitle, setLibTitle] = useState(library?.title || '');
  const [libOverview, setLibOverview] = useState(library?.overview || '');
  const [libUrl, setLibUrl] = useState(library?.portalUrl || '');
  const [libResources, setLibResources] = useState(() => {
    if (!library) return '';
    if (Array.isArray(library.resources)) {
      return library.resources.map((r: any) => typeof r === 'string' ? r : r.name).join(', ');
    }
    if (Array.isArray(library.eResources)) {
      return library.eResources.join(', ');
    }
    return '';
  });
  const [libNotices, setLibNotices] = useState((library?.notices || []).join('\n'));

  // Sync state when context data loads from Firestore
  useEffect(() => {
    if (siteConfig) {
      setAboutP1(siteConfig.aboutP1 || '');
      setAboutP2(siteConfig.aboutP2 || '');
      setUniName(siteConfig.universityName || 'Nagaland University (A Central University)');
      setUniUrl(siteConfig.universityUrl || 'https://nagalanduniversity.ac.in');
      setUniGenesisUrl(siteConfig.universityGenesisUrl || 'https://nagalanduniversity.ac.in/genesis');
      setSyllabusUrl(siteConfig.syllabusUrl || 'https://nagalanduniversity.ac.in/links/page/dynp-nep-fyugp-syllabus');
      setEmail(siteConfig.officialEmail || siteConfig.contactEmail || 'mdrc@nagalanduniversity.ac.in');
      setPhone(siteConfig.officialPhone || siteConfig.contactPhone || '+91 (369) 2268271');
      setLocation(siteConfig.campusLocation || 'Lumami, Zunheboto District, Nagaland — 798627');
      setFooterText(siteConfig.footerText || '© 2026 Multi-Disciplinary Research Centre (MDRC), Nagaland University.');
      setFacebookUrl(siteConfig.socialLinks?.facebook || '');
      setTwitterUrl(siteConfig.socialLinks?.twitter || '');
      setYoutubeUrl(siteConfig.socialLinks?.youtube || '');
      setInstagramUrl(siteConfig.socialLinks?.instagram || '');
    }
  }, [siteConfig]);

  useEffect(() => {
    if (paymentPortal) {
      setSbiUrl(paymentPortal.portalUrl || paymentPortal.sbiCollectUrl || '');
      setAccountName(paymentPortal.bankName || paymentPortal.accountName || 'State Bank of India');
      setAccountNumber(paymentPortal.accountNumber || '');
      setIfsc(paymentPortal.ifscCode || '');
      setBankBranch(paymentPortal.bankName || paymentPortal.bankBranch || 'State Bank of India');
      setPayInstructions(paymentPortal.description || paymentPortal.instructions || '');
    }
  }, [paymentPortal]);

  useEffect(() => {
    if (library) {
      setLibTitle(library.title || '');
      setLibOverview(library.overview || '');
      setLibUrl(library.portalUrl || '');
      const resList = Array.isArray(library.resources)
        ? library.resources.map((r: any) => typeof r === 'string' ? r : r.name)
        : (Array.isArray(library.eResources) ? library.eResources : []);
      setLibResources(resList.join(', '));
      setLibNotices((library.notices || []).join('\n'));
    }
  }, [library]);

  // Section Toggles
  const currentSections = siteConfig.sections || {
    showHeroIntro: true,
    showSlider: true,
    showQuickAccess: true,
    showLatestNews: true,
    showSocialLinks: true
  };

  const handleToggleSection = async (key: keyof typeof currentSections) => {
    try {
      await updateSiteConfig({
        sections: {
          ...currentSections,
          [key]: !currentSections[key]
        }
      });
      showNotification('Section visibility updated.');
    } catch (err) {
      console.error('Failed to toggle section:', err);
      showNotification('Failed to update section visibility in Firebase.');
    }
  };

  const handleSaveSocial = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateSiteConfig({
        socialLinks: {
          facebook: facebookUrl.trim(),
          twitter: twitterUrl.trim(),
          youtube: youtubeUrl.trim(),
          instagram: instagramUrl.trim()
        }
      });
      showNotification('Official social media links updated successfully.');
    } catch (err) {
      console.error('Failed to save social links:', err);
      showNotification('Failed to update social links in Firebase.');
    }
  };

  const handleSaveAbout = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateSiteConfig({
        aboutP1: aboutP1.trim(),
        aboutP2: aboutP2.trim()
      });
      showNotification('About MDRC content updated.');
    } catch (err) {
      console.error('Failed to save about text:', err);
      showNotification('Failed to update About content in Firebase.');
    }
  };

  const handleSaveUni = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateSiteConfig({
        universityName: uniName.trim(),
        universityUrl: uniUrl.trim(),
        syllabusUrl: syllabusUrl.trim()
      });
      showNotification('University details and links saved.');
    } catch (err) {
      console.error('Failed to save university info:', err);
      showNotification('Failed to update university info in Firebase.');
    }
  };

  const handleSaveContact = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateSiteConfig({
        officialEmail: email.trim(),
        officialPhone: phone.trim(),
        campusLocation: location.trim(),
        campusAddress: location.trim(),
        footerText: footerText.trim()
      });
      showNotification('Contact & Footer information updated.');
    } catch (err) {
      console.error('Failed to save contact info:', err);
      showNotification('Failed to update contact info in Firebase.');
    }
  };

  const handleSavePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updatePaymentPortal({
        portalUrl: sbiUrl.trim(),
        bankName: bankBranch.trim() || 'State Bank of India',
        description: payInstructions.trim()
      });
      showNotification('Fee payment portal settings updated.');
    } catch (err) {
      console.error('Failed to save payment settings:', err);
      showNotification('Failed to update payment settings in Firebase.');
    }
  };

  const handleSaveLibrary = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const resourceItems = libResources
        .split(',')
        .map(r => r.trim())
        .filter(Boolean)
        .map(name => ({
          name,
          description: 'E-Resource Access & Research Commons',
          link: libUrl.trim() || 'https://nagalanduniversity.ac.in/library'
        }));

      await updateLibrary({
        title: libTitle.trim(),
        overview: libOverview.trim(),
        portalUrl: libUrl.trim(),
        resources: resourceItems,
        notices: libNotices.split('\n').map(n => n.trim()).filter(Boolean)
      });
      showNotification('Library and knowledge commons settings saved.');
    } catch (err) {
      console.error('Failed to save library settings:', err);
      showNotification('Failed to update library settings in Firebase.');
    }
  };

  return (
    <div className="space-y-8">
      {/* 1. About MDRC Content */}
      <form onSubmit={handleSaveAbout} className="p-6 rounded-2xl bg-slate-900/60 border border-white/[0.08] shadow-xl space-y-4">
        <div className="flex items-center gap-3 pb-3 border-b border-white/10">
          <div className="p-2 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
            <Info className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-blue-400 uppercase tracking-widest block">
              Core Overview
            </span>
            <h3 className="text-lg font-bold text-white">
              About MDRC Content
            </h3>
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1">
            Section Paragraph 1 (Mission & Institutional Scope)
          </label>
          <textarea
            rows={3}
            value={aboutP1}
            onChange={e => setAboutP1(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1">
            Section Paragraph 2 (Facilities, Research Thrust & Faculty)
          </label>
          <textarea
            rows={3}
            value={aboutP2}
            onChange={e => setAboutP2(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white shadow-lg shadow-blue-600/30 flex items-center gap-1.5"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Save About Content</span>
          </button>
        </div>
      </form>

      {/* 2. University Details & Links */}
      <form onSubmit={handleSaveUni} className="p-6 rounded-2xl bg-slate-900/60 border border-white/[0.08] shadow-xl space-y-4">
        <div className="flex items-center gap-3 pb-3 border-b border-white/10">
          <div className="p-2 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-blue-400 uppercase tracking-widest block">
              University Affiliation
            </span>
            <h3 className="text-lg font-bold text-white">
              University Details & External Portals
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">
              Affiliated University Name
            </label>
            <input
              type="text"
              value={uniName}
              onChange={e => setUniName(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">
              Official University Website URL
            </label>
            <input
              type="url"
              value={uniUrl}
              onChange={e => setUniUrl(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">
              University Genesis / About History URL
            </label>
            <input
              type="url"
              value={uniGenesisUrl}
              onChange={e => setUniGenesisUrl(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">
              NEP FYUGP Syllabus Portal URL
            </label>
            <input
              type="url"
              value={syllabusUrl}
              onChange={e => setSyllabusUrl(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white shadow-lg shadow-blue-600/30 flex items-center gap-1.5"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Save University Details</span>
          </button>
        </div>
      </form>

      {/* 3. Section Visibility Switches */}
      <div className="p-6 rounded-2xl bg-slate-900/60 border border-white/[0.08] shadow-xl space-y-4">
        <div className="flex items-center gap-3 pb-3 border-b border-white/10">
          <div className="p-2 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
            <SlidersHorizontal className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-blue-400 uppercase tracking-widest block">
              Layout Architecture
            </span>
            <h3 className="text-lg font-bold text-white">
              Homepage Section Visibility Toggles
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          <button
            onClick={() => handleToggleSection('showHeroIntro')}
            className={`p-4 rounded-xl border text-left transition-all flex flex-col justify-between h-28 cursor-pointer ${
              currentSections.showHeroIntro
                ? 'bg-blue-600/20 border-blue-500/40 text-white'
                : 'bg-black/30 border-white/10 text-slate-400'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold">Hero Introduction</span>
              {currentSections.showHeroIntro ? <Eye className="w-4 h-4 text-blue-400" /> : <EyeOff className="w-4 h-4 text-slate-500" />}
            </div>
            <span className="text-[11px] text-slate-400">
              {currentSections.showHeroIntro ? 'Enabled on Homepage' : 'Hidden'}
            </span>
          </button>

          <button
            onClick={() => handleToggleSection('showSlider')}
            className={`p-4 rounded-xl border text-left transition-all flex flex-col justify-between h-28 cursor-pointer ${
              currentSections.showSlider
                ? 'bg-blue-600/20 border-blue-500/40 text-white'
                : 'bg-black/30 border-white/10 text-slate-400'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold">Image Slider (IMG 01–05)</span>
              {currentSections.showSlider ? <Eye className="w-4 h-4 text-blue-400" /> : <EyeOff className="w-4 h-4 text-slate-500" />}
            </div>
            <span className="text-[11px] text-slate-400">
              {currentSections.showSlider ? 'Enabled on Homepage' : 'Hidden'}
            </span>
          </button>

          <button
            onClick={() => handleToggleSection('showQuickAccess')}
            className={`p-4 rounded-xl border text-left transition-all flex flex-col justify-between h-28 cursor-pointer ${
              currentSections.showQuickAccess
                ? 'bg-blue-600/20 border-blue-500/40 text-white'
                : 'bg-black/30 border-white/10 text-slate-400'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold">Quick Access Bar</span>
              {currentSections.showQuickAccess ? <Eye className="w-4 h-4 text-blue-400" /> : <EyeOff className="w-4 h-4 text-slate-500" />}
            </div>
            <span className="text-[11px] text-slate-400">
              {currentSections.showQuickAccess ? 'Enabled on Homepage' : 'Hidden'}
            </span>
          </button>

          <button
            onClick={() => handleToggleSection('showLatestNews')}
            className={`p-4 rounded-xl border text-left transition-all flex flex-col justify-between h-28 cursor-pointer ${
              currentSections.showLatestNews
                ? 'bg-blue-600/20 border-blue-500/40 text-white'
                : 'bg-black/30 border-white/10 text-slate-400'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold">Latest News Section</span>
              {currentSections.showLatestNews ? <Eye className="w-4 h-4 text-blue-400" /> : <EyeOff className="w-4 h-4 text-slate-500" />}
            </div>
            <span className="text-[11px] text-slate-400">
              {currentSections.showLatestNews ? 'Enabled on Homepage' : 'Hidden'}
            </span>
          </button>

          <button
            onClick={() => handleToggleSection('showSocialLinks')}
            className={`p-4 rounded-xl border text-left transition-all flex flex-col justify-between h-28 cursor-pointer ${
              currentSections.showSocialLinks !== false
                ? 'bg-blue-600/20 border-blue-500/40 text-white'
                : 'bg-black/30 border-white/10 text-slate-400'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold">Social Links Bar</span>
              {currentSections.showSocialLinks !== false ? <Eye className="w-4 h-4 text-blue-400" /> : <EyeOff className="w-4 h-4 text-slate-500" />}
            </div>
            <span className="text-[11px] text-slate-400">
              {currentSections.showSocialLinks !== false ? 'Enabled on Homepage' : 'Hidden'}
            </span>
          </button>
        </div>
      </div>

      {/* 4. Official Social Media Channels & Links */}
      <form onSubmit={handleSaveSocial} className="p-6 rounded-2xl bg-slate-900/60 border border-white/[0.08] shadow-xl space-y-5">
        <div className="flex items-center gap-3 pb-3 border-b border-white/10">
          <div className="p-2 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
            <Share2 className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-blue-400 uppercase tracking-widest block">
              Public Presence &amp; Outreach
            </span>
            <h3 className="text-lg font-bold text-white">
              Official Social Media Links (Main Page "SOCIAL" Section)
            </h3>
          </div>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed">
          Configure the official destination URLs for the circular social buttons on the main page (Facebook, X, YouTube, Instagram). You can leave them blank or update them anytime:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-slate-300 flex items-center gap-2 mb-1.5">
              <Facebook className="w-4 h-4 text-blue-400" />
              <span>Facebook Page URL</span>
            </label>
            <input
              type="url"
              placeholder="e.g. https://facebook.com/mdrcnagaland (leave blank if none)"
              value={facebookUrl}
              onChange={e => setFacebookUrl(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 flex items-center gap-2 mb-1.5">
              <span className="font-mono font-bold text-sm text-slate-200 leading-none">𝕏</span>
              <span>X (formerly Twitter) Profile URL</span>
            </label>
            <input
              type="url"
              placeholder="e.g. https://x.com/mdrcnagaland (leave blank if none)"
              value={twitterUrl}
              onChange={e => setTwitterUrl(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 flex items-center gap-2 mb-1.5">
              <Youtube className="w-4 h-4 text-red-400" />
              <span>YouTube Channel URL</span>
            </label>
            <input
              type="url"
              placeholder="e.g. https://youtube.com/@mdrcnagaland (leave blank if none)"
              value={youtubeUrl}
              onChange={e => setYoutubeUrl(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 flex items-center gap-2 mb-1.5">
              <Instagram className="w-4 h-4 text-pink-400" />
              <span>Instagram Profile URL</span>
            </label>
            <input
              type="url"
              placeholder="e.g. https://instagram.com/mdrcnagaland (leave blank if none)"
              value={instagramUrl}
              onChange={e => setInstagramUrl(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-white/[0.06]">
          <span className="text-[11px] text-slate-400">
            {(!facebookUrl && !twitterUrl && !youtubeUrl && !instagramUrl) 
              ? "All links are currently blank. Visitors clicking the circular icons will not be redirected away."
              : "Configured links will open in a new tab when clicked by visitors."}
          </span>
          <button
            type="submit"
            className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white shadow-lg shadow-blue-600/30 flex items-center justify-center gap-1.5 cursor-pointer flex-shrink-0"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Save Social Media Links</span>
          </button>
        </div>
      </form>

      {/* 5. Payment Portal & Fee Gateway */}
      <form onSubmit={handleSavePayment} className="p-6 rounded-2xl bg-slate-900/60 border border-white/[0.08] shadow-xl space-y-4">
        <div className="flex items-center gap-3 pb-3 border-b border-white/10">
          <div className="p-2 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
            <CreditCard className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-blue-400 uppercase tracking-widest block">
              Tuition & Examination Gateway
            </span>
            <h3 className="text-lg font-bold text-white">
              Fee Payment Portal Settings (SBI Collect)
            </h3>
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1">
            SBI Collect Direct Payment Gateway URL
          </label>
          <input
            type="url"
            value={sbiUrl}
            onChange={e => setSbiUrl(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Account Beneficiary</label>
            <input
              type="text"
              value={accountName}
              onChange={e => setAccountName(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Account Number</label>
            <input
              type="text"
              value={accountNumber}
              onChange={e => setAccountNumber(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">IFSC Code</label>
            <input
              type="text"
              value={ifsc}
              onChange={e => setIfsc(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Bank Branch</label>
            <input
              type="text"
              value={bankBranch}
              onChange={e => setBankBranch(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1">Payment Instructions</label>
          <textarea
            rows={2}
            value={payInstructions}
            onChange={e => setPayInstructions(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white shadow-lg shadow-blue-600/30 flex items-center gap-1.5"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Save Payment Settings</span>
          </button>
        </div>
      </form>

      {/* 5. Library & Knowledge Commons */}
      <form onSubmit={handleSaveLibrary} className="p-6 rounded-2xl bg-slate-900/60 border border-white/[0.08] shadow-xl space-y-4">
        <div className="flex items-center gap-3 pb-3 border-b border-white/10">
          <div className="p-2 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-blue-400 uppercase tracking-widest block">
              Knowledge Repository
            </span>
            <h3 className="text-lg font-bold text-white">
              Library & Knowledge Commons
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Library Header Title</label>
            <input
              type="text"
              value={libTitle}
              onChange={e => setLibTitle(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">OPAC / E-Library Portal URL</label>
            <input
              type="url"
              value={libUrl}
              onChange={e => setLibUrl(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1">Overview Description</label>
          <textarea
            rows={2}
            value={libOverview}
            onChange={e => setLibOverview(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1">Subscribed E-Resources (comma separated)</label>
          <input
            type="text"
            value={libResources}
            onChange={e => setLibResources(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white shadow-lg shadow-blue-600/30 flex items-center gap-1.5"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Save Library Settings</span>
          </button>
        </div>
      </form>

      {/* 6. Contact Coordinates & Footer */}
      <form onSubmit={handleSaveContact} className="p-6 rounded-2xl bg-slate-900/60 border border-white/[0.08] shadow-xl space-y-4">
        <div className="flex items-center gap-3 pb-3 border-b border-white/10">
          <div className="p-2 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-blue-400 uppercase tracking-widest block">
              Contact & Footprint
            </span>
            <h3 className="text-lg font-bold text-white">
              Official Coordinates & Footer Details
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Official Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Official Telephone / Contact</label>
            <input
              type="text"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1">Campus Physical Address</label>
          <input
            type="text"
            value={location}
            onChange={e => setLocation(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1">Public Footer Notice</label>
          <input
            type="text"
            value={footerText}
            onChange={e => setFooterText(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white shadow-lg shadow-blue-600/30 flex items-center gap-1.5"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Save Contact Coordinates</span>
          </button>
        </div>
      </form>
    </div>
  );
};
