import React, { useState, useMemo } from 'react';
import { useData } from '../../context/DataContext';
import { NewsItem } from '../../types';
import { 
  ArrowLeft, 
  Calendar, 
  Search, 
  Filter, 
  Pin, 
  FileText, 
  Download, 
  ExternalLink, 
  X, 
  Bell, 
  ArrowUpDown
} from 'lucide-react';
import { Breadcrumbs } from '../Breadcrumbs';

export const NewsNoticeView: React.FC = () => {
  const { newsList, newsItems, navigateBack, isInitialLoading } = useData();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeModalItem, setActiveModalItem] = useState<NewsItem | null>(null);
  const [sortOrder, setSortOrder] = useState<'latest' | 'oldest'>('latest');

  const rawList: NewsItem[] = Array.isArray(newsList) && newsList.length > 0
    ? newsList
    : (Array.isArray(newsItems) ? newsItems : []);

  // Parse date string into timestamp for accurate sorting
  const parseDateToTimestamp = (dateStr?: string): number => {
    if (!dateStr) return 0;
    const parsed = Date.parse(dateStr);
    if (!isNaN(parsed)) return parsed;

    // Try common fallback patterns e.g. "DD-MM-YYYY" or "YYYY-MM-DD"
    const parts = dateStr.split(/[-/.\s]+/);
    if (parts.length >= 3) {
      const parsedAlt = Date.parse(`${parts[1]} ${parts[0]}, ${parts[2]}`);
      if (!isNaN(parsedAlt)) return parsedAlt;
    }
    return 0;
  };

  // Categories list
  const categories = useMemo(() => {
    const cats = new Set<string>();
    rawList.forEach(item => {
      if (item.category && item.category.trim() !== '') {
        cats.add(item.category.trim());
      }
    });
    return ['All', ...Array.from(cats)];
  }, [rawList]);

  // Sort and filter news items
  const filteredAndSortedNews = useMemo(() => {
    return rawList
      .filter(item => {
        const matchesCat = selectedCategory === 'All' || 
          (item.category && item.category.toLowerCase() === selectedCategory.toLowerCase());
        
        const q = searchQuery.toLowerCase().trim();
        const matchesQuery = q === '' ||
          item.title.toLowerCase().includes(q) ||
          (item.shortDescription && item.shortDescription.toLowerCase().includes(q)) ||
          (item.fullContent && item.fullContent.toLowerCase().includes(q)) ||
          (item.category && item.category.toLowerCase().includes(q)) ||
          (item.date && item.date.toLowerCase().includes(q)) ||
          (item.serialNumber && String(item.serialNumber).toLowerCase().includes(q));

        return matchesCat && matchesQuery;
      })
      .sort((a, b) => {
        // Pinned items stay at top when sorting latest
        if (sortOrder === 'latest') {
          if (a.isPinned && !b.isPinned) return -1;
          if (!a.isPinned && b.isPinned) return 1;
        }

        const timeA = parseDateToTimestamp(a.date);
        const timeB = parseDateToTimestamp(b.date);

        if (sortOrder === 'latest') {
          if (timeB !== timeA) return timeB - timeA;
          return (b.serialNumber || '').localeCompare(a.serialNumber || '');
        } else {
          if (timeA !== timeB) return timeA - timeB;
          return (a.serialNumber || '').localeCompare(b.serialNumber || '');
        }
      });
  }, [rawList, selectedCategory, searchQuery, sortOrder]);

  const handleDownloadAttachment = (filename: string, fileData?: string) => {
    if (!fileData) {
      const blob = new Blob([
        `Nagaland University - Multi-Disciplinary Research Centre (MDRC)\n` +
        `Official Notification Document\n` +
        `Document Reference: ${filename}\n` +
        `Date of Notice: ${new Date().toLocaleDateString()}\n` +
        `Portal: https://nagalanduniversity.ac.in\n`
      ], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename.endsWith('.txt') || filename.endsWith('.pdf') ? filename : `${filename}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      return;
    }

    const link = document.createElement('a');
    link.href = fileData;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getCategoryColor = (category?: string) => {
    const c = (category || '').toLowerCase();
    if (c.includes('academic')) return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
    if (c.includes('research')) return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
    if (c.includes('admission')) return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
    if (c.includes('event') || c.includes('workshop')) return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
    if (c.includes('circular') || c.includes('tender')) return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20';
    return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-20">
      {/* Semantic Breadcrumbs */}
      <Breadcrumbs items={[{ label: 'News & Official Notices' }]} />

      {/* Back Button */}
      <button
        onClick={navigateBack}
        className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white mb-6 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Home</span>
      </button>

      {/* Header Banner */}
      <div className="mb-8 pb-6 border-b border-white/[0.08]">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-semibold uppercase tracking-wider mb-2">
          <Bell className="w-3.5 h-3.5" />
          <span>Official Bulletins & Notices</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-1">
          News & Notices
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-3xl leading-relaxed">
          Official institutional circulars, academic notifications, research proposals, examination announcements, and administrative updates from the Multi-Disciplinary Research Centre, Nagaland University.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="mb-8 p-4 sm:p-5 rounded-2xl bg-slate-900/60 border border-white/[0.08] backdrop-blur-md shadow-xl space-y-4">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search news and notices by keyword, title, reference or content..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-950/80 border border-white/10 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500/60 transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Sort Order Toggle */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              onClick={() => setSortOrder(prev => prev === 'latest' ? 'oldest' : 'latest')}
              className="px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] text-xs font-medium text-slate-300 flex items-center gap-2 transition-colors cursor-pointer"
              title="Toggle sorting direction"
            >
              <ArrowUpDown className="w-3.5 h-3.5 text-blue-400" />
              <span>Sort: {sortOrder === 'latest' ? 'Latest by Date' : 'Oldest First'}</span>
            </button>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none pt-1 border-t border-white/[0.04]">
          <div className="flex items-center gap-1 text-[11px] font-bold text-slate-500 uppercase tracking-wider mr-2 flex-shrink-0">
            <Filter className="w-3 h-3" />
            <span>Category:</span>
          </div>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/30 font-semibold'
                  : 'bg-white/[0.03] text-slate-400 hover:text-white hover:bg-white/[0.06] border border-transparent'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results Header Count */}
      <div className="flex items-center justify-between mb-4 px-1">
        <span className="text-xs text-slate-400 font-medium">
          Showing <strong className="text-white font-semibold">{filteredAndSortedNews.length}</strong> {filteredAndSortedNews.length === 1 ? 'Notice' : 'Notices'} (Sorted latest by date)
        </span>
      </div>

      {/* News & Notices List */}
      {isInitialLoading ? (
        <div className="space-y-4">
          {[1, 2, 3, 4].map(idx => (
            <div key={idx} className="p-6 rounded-2xl bg-slate-900/40 border border-white/[0.06] animate-pulse space-y-3">
              <div className="h-5 w-48 bg-slate-800 rounded" />
              <div className="h-4 w-full bg-slate-850 rounded" />
              <div className="h-4 w-2/3 bg-slate-850 rounded" />
            </div>
          ))}
        </div>
      ) : filteredAndSortedNews.length === 0 ? (
        <div className="p-12 rounded-3xl bg-slate-900/30 border border-white/[0.06] text-center space-y-3">
          <FileText className="w-8 h-8 text-slate-600 mx-auto" />
          <h3 className="text-base font-bold text-white">No notices found</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            No news or notices match your search criteria. Try selecting another category or clearing your search term.
          </p>
          {(searchQuery || selectedCategory !== 'All') && (
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="px-4 py-2 rounded-xl bg-blue-600/30 hover:bg-blue-600/50 text-blue-300 text-xs font-semibold transition-colors mt-2"
            >
              Clear Filters
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredAndSortedNews.map((item, index) => {
            const serialDisplay = item.serialNumber || (index + 1 < 10 ? `0${index + 1}` : `${index + 1}`);

            return (
              <article
                key={item.id}
                className={`p-6 sm:p-7 rounded-2xl sm:rounded-3xl transition-all border shadow-xl relative overflow-hidden group ${
                  item.isPinned
                    ? 'bg-slate-900/70 border-blue-500/30 hover:border-blue-500/50 shadow-blue-900/10'
                    : 'bg-slate-900/45 border-white/[0.08] hover:border-white/[0.16]'
                }`}
              >
                {/* Subtle top indicator for pinned */}
                {item.isPinned && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-500" />
                )}

                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    {/* Serial Tag */}
                    <span className="px-2.5 py-0.5 rounded-lg bg-white/[0.05] border border-white/[0.08] font-mono text-[11px] font-bold text-slate-300">
                      REF #{serialDisplay}
                    </span>

                    {/* Category Badge */}
                    {item.category && (
                      <span className={`px-2.5 py-0.5 rounded-lg text-[11px] font-bold border ${getCategoryColor(item.category)}`}>
                        {item.category}
                      </span>
                    )}

                    {/* Pinned Tag */}
                    {item.isPinned && (
                      <span className="px-2.5 py-0.5 rounded-lg bg-blue-500/20 text-blue-300 border border-blue-500/30 text-[11px] font-bold inline-flex items-center gap-1">
                        <Pin className="w-3 h-3 fill-blue-300" />
                        <span>Pinned Notice</span>
                      </span>
                    )}
                  </div>

                  {/* Date Display */}
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                    <Calendar className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
                    <span>{item.date}</span>
                  </div>
                </div>

                {/* Title */}
                <h2 className="text-base sm:text-lg font-bold text-white tracking-tight leading-snug group-hover:text-blue-200 transition-colors">
                  {item.title}
                </h2>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-300 mt-2.5 leading-relaxed">
                  {item.shortDescription}
                </p>

                {/* Attachments and Action Bar */}
                <div className="mt-5 pt-4 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    {/* Primary Attachment */}
                    {item.attachmentName && (
                      <button
                        onClick={() => handleDownloadAttachment(item.attachmentName!)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer"
                      >
                        <FileText className="w-3.5 h-3.5 text-amber-400" />
                        <span className="truncate max-w-[200px]">{item.attachmentName}</span>
                        <Download className="w-3 h-3 text-slate-400" />
                      </button>
                    )}

                    {/* Multiple attachments */}
                    {item.attachments && item.attachments.length > 0 && (
                      item.attachments.map(att => (
                        <button
                          key={att.id}
                          onClick={() => handleDownloadAttachment(att.name, att.url)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5 text-blue-400" />
                          <span className="truncate max-w-[180px]">{att.name}</span>
                          <Download className="w-3 h-3 text-slate-400" />
                        </button>
                      ))
                    )}

                    {/* External Link */}
                    {item.externalLink && (
                      <a
                        href={item.externalLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-500/10 hover:bg-blue-500/20 text-blue-300 text-xs font-semibold transition-colors"
                      >
                        <span>Official Portal</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>

                  {/* Read Full Notice Button */}
                  <button
                    onClick={() => setActiveModalItem(item)}
                    className="px-4 py-2 rounded-xl bg-blue-600/30 hover:bg-blue-600/50 text-blue-200 hover:text-white border border-blue-500/30 text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer self-start sm:self-auto"
                  >
                    <span>Read Full Notice</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Full Notice Modal */}
      {activeModalItem && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-slate-900 border border-white/10 rounded-3xl p-6 sm:p-8 space-y-5 max-h-[85vh] overflow-y-auto shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 pb-3 border-b border-white/10">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2.5 py-0.5 rounded-md bg-white/[0.06] font-mono text-[11px] font-bold text-slate-300">
                    REF #{activeModalItem.serialNumber || 'NOTICE'}
                  </span>
                  {activeModalItem.category && (
                    <span className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold border ${getCategoryColor(activeModalItem.category)}`}>
                      {activeModalItem.category}
                    </span>
                  )}
                  {activeModalItem.isPinned && (
                    <span className="px-2.5 py-0.5 rounded-md bg-blue-500/20 text-blue-300 text-[11px] font-bold">
                      Pinned
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Calendar className="w-3.5 h-3.5 text-blue-400" />
                  <span>Published on {activeModalItem.date}</span>
                </div>
              </div>

              <button
                onClick={() => setActiveModalItem(null)}
                className="p-1.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Title */}
            <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight leading-snug">
              {activeModalItem.title}
            </h3>

            {/* Modal Content */}
            <div className="p-4 rounded-2xl bg-slate-950/60 border border-white/[0.06] text-xs sm:text-sm text-slate-200 leading-relaxed space-y-3 whitespace-pre-wrap">
              {activeModalItem.fullContent || activeModalItem.shortDescription}
            </div>

            {/* Modal Attachments Section */}
            {(activeModalItem.attachmentName || (activeModalItem.attachments && activeModalItem.attachments.length > 0)) && (
              <div className="space-y-2 pt-2 border-t border-white/[0.08]">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-amber-400" />
                  <span>Official Attachments & Documents</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {activeModalItem.attachmentName && (
                    <button
                      onClick={() => handleDownloadAttachment(activeModalItem.attachmentName!)}
                      className="p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.08] text-xs text-slate-200 flex items-center justify-between gap-2 transition-colors text-left"
                    >
                      <div className="flex items-center gap-2 truncate">
                        <FileText className="w-4 h-4 text-amber-400 flex-shrink-0" />
                        <span className="truncate">{activeModalItem.attachmentName}</span>
                      </div>
                      <Download className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
                    </button>
                  )}

                  {activeModalItem.attachments?.map(att => (
                    <button
                      key={att.id}
                      onClick={() => handleDownloadAttachment(att.name, att.url)}
                      className="p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.08] text-xs text-slate-200 flex items-center justify-between gap-2 transition-colors text-left"
                    >
                      <div className="flex items-center gap-2 truncate">
                        <FileText className="w-4 h-4 text-blue-400 flex-shrink-0" />
                        <span className="truncate">{att.name}</span>
                      </div>
                      <Download className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Modal Actions */}
            <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
              {activeModalItem.externalLink ? (
                <a
                  href={activeModalItem.externalLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-lg shadow-blue-600/30 flex items-center gap-1.5 transition-all"
                >
                  <span>Open Official Link</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : <div />}

              <button
                onClick={() => setActiveModalItem(null)}
                className="px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-xs font-bold text-white transition-colors cursor-pointer"
              >
                Close Notice
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
