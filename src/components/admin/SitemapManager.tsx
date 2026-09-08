import React, { useState, useMemo } from 'react';
import { useData } from '../../context/DataContext';
import { 
  BASE_SITE_URL, 
  CORE_SITEMAP_PAGES, 
  SitemapUrlEntry, 
  generateSitemapXml 
} from '../../utils/sitemapGenerator';
import { 
  Globe, 
  Download, 
  Copy, 
  Check, 
  RefreshCw, 
  Calendar, 
  Search, 
  ExternalLink, 
  ShieldCheck, 
  FileCode, 
  SlidersHorizontal,
  Sparkles,
  Info,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';

export const SitemapManager: React.FC = () => {
  const { newsItems = [], navCategories = [] } = useData();

  const [copied, setCopied] = useState(false);
  const [includeNewsArticles, setIncludeNewsArticles] = useState(true);
  const [includeTimeInLastmod, setIncludeTimeInLastmod] = useState(true);
  const [searchFilter, setSearchFilter] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);

  // Check if students category is hidden
  const isStudentsHidden = useMemo(() => {
    const stuCat = navCategories.find(c => c.id === 'students' || c.title.toLowerCase() === 'students');
    return stuCat?.isHidden ?? false;
  }, [navCategories]);

  // Track editable page entries with initial values
  const [pageEntries, setPageEntries] = useState<SitemapUrlEntry[]>(() => {
    const today = new Date().toISOString().split('T')[0];
    return CORE_SITEMAP_PAGES.map(p => ({ ...p, lastmod: today }));
  });

  // Combine core pages with dynamic news items and filter out hidden categories
  const activeEntries = useMemo(() => {
    let list = [...pageEntries];

    // Exclude students pages if category is hidden
    if (isStudentsHidden) {
      list = list.filter(p => !p.path.includes('student'));
    }

    // Include dynamic news & notice items if enabled
    if (includeNewsArticles && newsItems.length > 0) {
      const newsEntries: SitemapUrlEntry[] = newsItems.map(item => {
        let itemDate = new Date().toISOString().split('T')[0];
        if (item.date) {
          const parsed = new Date(item.date);
          if (!isNaN(parsed.getTime())) {
            itemDate = parsed.toISOString().split('T')[0];
          }
        }
        return {
          path: `/news?id=${encodeURIComponent(item.id)}`,
          title: `News: ${item.title.substring(0, 45)}...`,
          changefreq: 'monthly',
          priority: '0.7',
          lastmod: itemDate,
          isDynamicArticle: true
        };
      });
      list = [...list, ...newsEntries];
    }

    return list;
  }, [pageEntries, isStudentsHidden, includeNewsArticles, newsItems]);

  // Filtered entries for table view
  const filteredEntries = useMemo(() => {
    if (!searchFilter.trim()) return activeEntries;
    const q = searchFilter.toLowerCase();
    return activeEntries.filter(
      e => e.path.toLowerCase().includes(q) || e.title.toLowerCase().includes(q)
    );
  }, [activeEntries, searchFilter]);

  // Generate complete XML string
  const currentXml = useMemo(() => {
    return generateSitemapXml(activeEntries, BASE_SITE_URL, includeTimeInLastmod);
  }, [activeEntries, includeTimeInLastmod]);

  const showNotification = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 3500);
  };

  // Bulk update all <lastmod> dates to today
  const handleUpdateAllLastmodToToday = () => {
    const today = new Date().toISOString().split('T')[0];
    setPageEntries(prev => prev.map(p => ({ ...p, lastmod: today })));
    showNotification('Updated all <lastmod> timestamps to today for Google indexing.');
  };

  // Update a single entry's lastmod date
  const handleUpdateSingleLastmod = (path: string, newDate: string) => {
    setPageEntries(prev =>
      prev.map(p => (p.path === path ? { ...p, lastmod: newDate } : p))
    );
  };

  // Update a single entry's priority
  const handleUpdatePriority = (path: string, newPriority: string) => {
    setPageEntries(prev =>
      prev.map(p => (p.path === path ? { ...p, priority: newPriority } : p))
    );
  };

  // Update a single entry's changefreq
  const handleUpdateChangefreq = (path: string, newFreq: any) => {
    setPageEntries(prev =>
      prev.map(p => (p.path === path ? { ...p, changefreq: newFreq } : p))
    );
  };

  // Copy XML to clipboard
  const handleCopyXml = async () => {
    try {
      await navigator.clipboard.writeText(currentXml);
      setCopied(true);
      showNotification('Sitemap XML copied to clipboard.');
      setTimeout(() => setCopied(false), 3000);
    } catch {
      showNotification('Failed to copy to clipboard.');
    }
  };

  // Download sitemap.xml file directly
  const handleDownloadXml = () => {
    const blob = new Blob([currentXml], { type: 'application/xml;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'sitemap.xml');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showNotification('sitemap.xml downloaded successfully.');
  };

  return (
    <div id="sitemap-seo-manager" className="space-y-6">
      {/* Top Banner explaining Google Search Console lastmod requirement */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-950/60 via-slate-900 to-indigo-950/50 border border-blue-500/30 backdrop-blur-xl shadow-xl space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-blue-400 font-bold text-sm">
            <Globe className="w-5 h-5 text-blue-400" />
            <span>Google Search Console & XML Sitemap Indexing</span>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>W3C DateTime &lt;lastmod&gt; Validated</span>
          </span>
        </div>

        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          <strong className="text-white">Google Search Indexing Requirement:</strong> &ldquo;To request indexing of many new or updated pages, your best choice is to submit a sitemap, with the updated pages marked by <code className="px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300 font-mono text-xs font-bold">&lt;lastmod&gt;</code>&rdquo;. Marking your pages with accurate modification dates tells Googlebot exactly which content has changed so it gets re-crawled and indexed quickly without wasting crawl budget.
        </p>

        <div className="pt-2 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleUpdateAllLastmodToToday}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-all shadow-lg shadow-blue-600/30 flex items-center gap-2 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Mark All Pages Updated Today ({new Date().toISOString().split('T')[0]})</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadXml}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-all shadow-lg shadow-emerald-600/30 flex items-center gap-2 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download sitemap.xml</span>
          </button>

          <button
            type="button"
            onClick={handleCopyXml}
            className="px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-slate-200 hover:text-white font-semibold text-xs transition-all flex items-center gap-2 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied XML!' : 'Copy XML'}</span>
          </button>

          <a
            href="https://search.google.com/search-console"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 font-semibold text-xs transition-all flex items-center gap-1.5 ml-auto"
          >
            <span>Open Google Search Console</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {feedback && (
        <div className="p-3.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-medium flex items-center gap-2 animate-in fade-in">
          <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      {/* Indexing Stats and Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.08] backdrop-blur-md">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
            Total Indexable URLs
          </div>
          <div className="text-2xl font-black text-white">
            {activeEntries.length}
          </div>
          <div className="text-[11px] text-emerald-400 mt-1 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" />
            <span>Ready for Googlebot</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.08] backdrop-blur-md">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
            Sitemap URL Location
          </div>
          <div className="text-sm font-bold text-blue-400 font-mono truncate">
            https://mdrc.in/sitemap.xml
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            Submit in Search Console &gt; Sitemaps
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.08] backdrop-blur-md">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
            Hidden Category Guard
          </div>
          <div className="text-sm font-bold text-white">
            {isStudentsHidden ? (
              <span className="text-amber-400 inline-flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Students Excluded</span>
              </span>
            ) : (
              <span className="text-emerald-400 inline-flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>All Categories Public</span>
              </span>
            )}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            {isStudentsHidden ? 'Hidden pages automatically omitted' : 'All public categories included'}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.08] backdrop-blur-md">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
            &lt;lastmod&gt; Format
          </div>
          <label className="flex items-center gap-2 cursor-pointer mt-1">
            <input
              type="checkbox"
              checked={includeTimeInLastmod}
              onChange={e => setIncludeTimeInLastmod(e.target.checked)}
              className="rounded bg-slate-800 border-white/20 text-blue-600 focus:ring-0 w-4 h-4 cursor-pointer"
            />
            <span className="text-xs text-slate-200">
              {includeTimeInLastmod ? 'Full ISO + Timezone' : 'Date Only (YYYY-MM-DD)'}
            </span>
          </label>
          <div className="text-[10px] text-slate-400 mt-1 font-mono">
            {includeTimeInLastmod ? '2026-09-08T00:00:00+00:00' : '2026-09-08'}
          </div>
        </div>
      </div>

      {/* Options & Search Bar */}
      <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Search URLs or page titles..."
            value={searchFilter}
            onChange={e => setSearchFilter(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex items-center gap-4 text-xs text-slate-300">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={includeNewsArticles}
              onChange={e => setIncludeNewsArticles(e.target.checked)}
              className="rounded bg-slate-800 border-white/20 text-blue-600 focus:ring-0 w-4 h-4 cursor-pointer"
            />
            <span>Include Individual News/Notice Articles ({newsItems.length})</span>
          </label>
        </div>
      </div>

      {/* Pages & <lastmod> Table */}
      <div className="rounded-2xl bg-white/[0.02] border border-white/[0.08] overflow-hidden">
        <div className="px-5 py-3 border-b border-white/[0.08] flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider">
            <SlidersHorizontal className="w-4 h-4 text-blue-400" />
            <span>Indexed URLs &amp; &lt;lastmod&gt; Timestamps</span>
          </div>
          <span className="text-xs text-slate-400">
            Showing {filteredEntries.length} of {activeEntries.length} URLs
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-white/[0.06] bg-white/[0.01] text-slate-400 font-bold uppercase text-[10px] tracking-wider">
                <th className="py-3 px-4">Page Title &amp; Relative Path</th>
                <th className="py-3 px-4">Full Canonical URL</th>
                <th className="py-3 px-4 w-44">&lt;lastmod&gt; Date</th>
                <th className="py-3 px-4 w-32">Change Frequency</th>
                <th className="py-3 px-4 w-28">Priority</th>
                <th className="py-3 px-4 w-24 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {filteredEntries.map((entry) => (
                <tr key={entry.path} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-4">
                    <div className="font-semibold text-white">
                      {entry.title}
                    </div>
                    <div className="text-[11px] text-blue-400 font-mono">
                      {entry.path}
                    </div>
                  </td>

                  <td className="py-3 px-4 font-mono text-[11px] text-slate-300">
                    {BASE_SITE_URL}{entry.path}
                  </td>

                  <td className="py-3 px-4">
                    <div className="flex items-center gap-1.5">
                      <input
                        type="date"
                        value={entry.lastmod}
                        onChange={(e) => handleUpdateSingleLastmod(entry.path, e.target.value)}
                        className="px-2 py-1 rounded-lg bg-black/40 border border-white/10 text-white text-xs focus:outline-none focus:border-blue-500 font-mono"
                      />
                    </div>
                  </td>

                  <td className="py-3 px-4">
                    <select
                      value={entry.changefreq}
                      onChange={(e) => handleUpdateChangefreq(entry.path, e.target.value)}
                      className="px-2 py-1 rounded-lg bg-black/40 border border-white/10 text-slate-200 text-xs focus:outline-none focus:border-blue-500"
                    >
                      <option value="always">always</option>
                      <option value="hourly">hourly</option>
                      <option value="daily">daily</option>
                      <option value="weekly">weekly</option>
                      <option value="monthly">monthly</option>
                      <option value="yearly">yearly</option>
                      <option value="never">never</option>
                    </select>
                  </td>

                  <td className="py-3 px-4">
                    <select
                      value={entry.priority}
                      onChange={(e) => handleUpdatePriority(entry.path, e.target.value)}
                      className="px-2 py-1 rounded-lg bg-black/40 border border-white/10 text-slate-200 text-xs focus:outline-none focus:border-blue-500 font-mono"
                    >
                      <option value="1.0">1.0 (Highest)</option>
                      <option value="0.9">0.9</option>
                      <option value="0.8">0.8</option>
                      <option value="0.7">0.7</option>
                      <option value="0.6">0.6</option>
                      <option value="0.5">0.5</option>
                      <option value="0.4">0.4</option>
                      <option value="0.3">0.3</option>
                    </select>
                  </td>

                  <td className="py-3 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        const today = new Date().toISOString().split('T')[0];
                        handleUpdateSingleLastmod(entry.path, today);
                        showNotification(`Updated ${entry.title} <lastmod> to today.`);
                      }}
                      className="px-2 py-1 rounded-md bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 text-[11px] font-medium transition-colors cursor-pointer"
                      title="Set lastmod to today"
                    >
                      Today
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* XML Code Preview */}
      <div className="rounded-2xl bg-white/[0.02] border border-white/[0.08] overflow-hidden">
        <div className="px-5 py-3 border-b border-white/[0.08] flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider">
            <FileCode className="w-4 h-4 text-emerald-400" />
            <span>Generated XML Output Preview</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyXml}
              className="px-3 py-1 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadXml}
              className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </button>
          </div>
        </div>

        <pre className="p-4 text-[11px] font-mono text-emerald-300/90 bg-black/60 overflow-x-auto max-h-72 scrollbar-thin">
          {currentXml}
        </pre>
      </div>

      {/* Google Search Console Step-by-Step Instructions */}
      <div className="p-6 rounded-2xl bg-slate-900/60 border border-white/[0.08] space-y-4">
        <div className="flex items-center gap-2 text-white font-bold text-sm">
          <Info className="w-4 h-4 text-blue-400" />
          <span>How to Submit &amp; Request Fast Indexing in Google Search Console:</span>
        </div>

        <ol className="list-decimal list-inside space-y-2 text-xs text-slate-300 leading-relaxed">
          <li>
            Open <a href="https://search.google.com/search-console" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline font-semibold">Google Search Console</a> and select the property <strong className="text-white">https://mdrc.in</strong>.
          </li>
          <li>
            In the left sidebar menu, click on <strong className="text-white">Sitemaps</strong> (under Indexing).
          </li>
          <li>
            In the <strong>&ldquo;Add a new sitemap&rdquo;</strong> input field, type <code className="px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300 font-mono font-bold">sitemap.xml</code> and click <strong className="text-white">Submit</strong>.
          </li>
          <li>
            Whenever you publish or modify news, syllabus, faculty, or admission notices, click <strong className="text-white">&ldquo;Mark All Pages Updated Today&rdquo;</strong> and re-submit or ping Google. Googlebot automatically reads the updated <code className="px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300 font-mono font-bold">&lt;lastmod&gt;</code> tags and indexes the fresh content without delay.
          </li>
        </ol>
      </div>
    </div>
  );
};
