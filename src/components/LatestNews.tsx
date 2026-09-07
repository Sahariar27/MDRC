import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { NewsItem } from '../types';
import { 
  Calendar, 
  ArrowRight, 
  Pin, 
  ExternalLink, 
  FileText, 
  Download, 
  X
} from 'lucide-react';

export const LatestNews: React.FC = () => {
  const { newsItems, newsList, isInitialLoading, navigateTo } = useData();
  const [activeModalItem, setActiveModalItem] = useState<NewsItem | null>(null);

  const rawList = Array.isArray(newsList) ? newsList : (Array.isArray(newsItems) ? newsItems : []);

  // Sort: pinned first, then by serial number ascending
  const sortedNews = [...rawList].sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;
    return a.serialNumber - b.serialNumber;
  });

  const handleDownloadAttachment = (filename: string, fileData?: string) => {
    if (!fileData) {
      // Create a fallback informational text file download
      const blob = new Blob([`Nagaland University - MDRC Official Document\nReference: ${filename}\nDate: ${new Date().toLocaleDateString()}`], { type: 'text/plain;charset=utf-8' });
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

    // Direct download data/blob or URL
    const link = document.createElement('a');
    link.href = fileData;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section 
      id="section-latest-news" 
      className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 sm:mb-20"
      aria-label="Latest Institutional News & Notices"
    >
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div className="flex items-center gap-2.5">
          <span className="w-1.5 h-4 bg-blue-500 rounded-full"></span>
          <h3 className="text-xs sm:text-sm font-bold tracking-widest text-slate-200 uppercase">
            Latest News & Notices
          </h3>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline text-[11px] text-slate-400 font-medium">
            Official University Notifications
          </span>
          <button
            onClick={() => navigateTo('news')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 hover:text-white border border-blue-500/30 text-xs font-semibold transition-all cursor-pointer"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {isInitialLoading ? (
        <div className="space-y-4" aria-label="Loading latest notices">
          {[1, 2, 3].map((skeletonIdx) => (
            <div
              key={`news-skeleton-${skeletonIdx}`}
              className="p-5 sm:p-6 rounded-2xl bg-slate-900/40 border border-white/[0.07] animate-pulse space-y-3"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="h-5 w-10 bg-blue-500/20 rounded" />
                  <div className="h-5 w-48 sm:w-72 bg-slate-800/80 rounded" />
                </div>
                {skeletonIdx === 1 && (
                  <div className="h-6 w-24 bg-blue-500/10 rounded-full" />
                )}
              </div>
              <div className="h-3 w-32 bg-slate-800/50 rounded pl-0 sm:pl-9" />
              <div className="space-y-1.5 pl-0 sm:pl-9">
                <div className="h-3.5 w-full bg-slate-800/40 rounded" />
                <div className="h-3.5 w-4/5 bg-slate-800/30 rounded" />
              </div>
              <div className="pt-1 pl-0 sm:pl-9">
                <div className="h-4 w-20 bg-blue-500/20 rounded" />
              </div>
            </div>
          ))}
        </div>
      ) : sortedNews.length === 0 ? (
        <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/[0.06] text-center text-slate-400">
          <p className="text-sm">No news or notices currently published.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {sortedNews.map((item, index) => {
            // Formatted serial number e.g. 01, 02, 03
            const serial = index + 1 < 10 ? `0${index + 1}` : `${index + 1}`;

            return (
              <article
                key={item.id}
                id={`news-item-${item.id}`}
                className={`p-5 sm:p-6 rounded-2xl transition-all border ${
                  item.isPinned
                    ? 'bg-slate-900/55 border-blue-500/30 hover:border-blue-500/50 shadow-[0_4px_24px_rgba(59,130,246,0.08)]'
                    : 'bg-slate-900/40 border-white/[0.07] hover:border-white/[0.14] shadow-[0_4px_20px_rgba(0,0,0,0.3)]'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-2">
                  <div className="flex items-center gap-3">
                    {/* Serial Number Display */}
                    <span className="font-mono text-base sm:text-lg font-bold text-blue-400">
                      {serial} —
                    </span>

                    <h4 className="text-base sm:text-lg font-bold text-white tracking-tight leading-snug">
                      {item.title}
                    </h4>
                  </div>

                  {item.isPinned && (
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-[11px] font-semibold self-start flex-shrink-0">
                      <Pin className="w-3 h-3 rotate-45 text-blue-400" />
                      <span>Official Notice</span>
                    </div>
                  )}
                </div>

                {/* Date */}
                <div className="flex items-center gap-2 text-xs text-slate-400 font-medium mb-3 pl-0 sm:pl-9">
                  <Calendar className="w-3.5 h-3.5 text-slate-500" />
                  <time dateTime={item.date}>{item.date}</time>
                  {item.attachmentName && (
                    <>
                      <span className="text-slate-600">•</span>
                      <span className="text-emerald-400 flex items-center gap-1">
                        <FileText className="w-3 h-3" />
                        Attachment Available
                      </span>
                    </>
                  )}
                </div>

                {/* Short Description */}
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4 pl-0 sm:pl-9">
                  {item.shortDescription}
                </p>

                {/* Read More Trigger */}
                <div className="pl-0 sm:pl-9 pt-1 flex items-center justify-between">
                  <button
                    onClick={() => setActiveModalItem(item)}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-blue-400 hover:text-blue-300 active:text-blue-200 transition-colors group cursor-pointer"
                  >
                    <span>Read More</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>

                  {item.externalLink && (
                    <a
                      href={item.externalLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-slate-400 hover:text-slate-200 flex items-center gap-1 transition-colors"
                    >
                      <span>External Reference</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}

          {/* View All Button below articles */}
          <div className="pt-2 text-center">
            <button
              onClick={() => navigateTo('news')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white border border-white/[0.08] text-xs font-semibold transition-all cursor-pointer"
            >
              <span>View All News & Notices Archive</span>
              <ArrowRight className="w-3.5 h-3.5 text-blue-400" />
            </button>
          </div>
        </div>
      )}

      {/* News Detail Modal */}
      {activeModalItem && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-150"
          onClick={() => setActiveModalItem(null)}
        >
          <div 
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-slate-900/95 border border-white/[0.12] p-6 sm:p-8 shadow-2xl relative text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/[0.08] mb-5">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 font-mono text-xs font-bold">
                    Notice #{activeModalItem.serialNumber}
                  </span>
                  <span className="text-xs text-slate-400 font-medium">
                    {activeModalItem.date}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight mt-2">
                  {activeModalItem.title}
                </h3>
              </div>

              <button
                onClick={() => setActiveModalItem(null)}
                className="p-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-slate-400 hover:text-white transition-colors"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
              <p className="font-medium text-slate-200">
                {activeModalItem.shortDescription}
              </p>
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.05] text-slate-300">
                <p className="whitespace-pre-line">{activeModalItem.fullContent}</p>
              </div>
            </div>

            {/* Document or Link Actions */}
            {((activeModalItem.attachments && activeModalItem.attachments.length > 0) || activeModalItem.attachmentName || activeModalItem.externalLink) && (
              <div className="mt-6 pt-5 border-t border-white/[0.08] space-y-3">
                {/* Multiple Attachments */}
                {activeModalItem.attachments && activeModalItem.attachments.length > 0 && (
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                      Attached Documents ({activeModalItem.attachments.length}):
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      {activeModalItem.attachments.map((att) => (
                        <button
                          key={att.id}
                          onClick={() => handleDownloadAttachment(att.name, att.url)}
                          className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.06] hover:bg-emerald-600/20 hover:border-emerald-500/40 border border-white/10 text-xs font-semibold text-slate-200 hover:text-emerald-300 transition-colors cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5 text-emerald-400" />
                          <span>{att.name}</span>
                          <span className="text-[10px] text-slate-400">({att.size})</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Legacy single attachment fallback */}
                {(!activeModalItem.attachments || activeModalItem.attachments.length === 0) && activeModalItem.attachmentName && (
                  <button
                    onClick={() => handleDownloadAttachment(activeModalItem.attachmentName || 'Notice_Doc.pdf', activeModalItem.attachmentUrl)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-emerald-600/20 hover:border-emerald-500/40 border border-white/10 text-xs font-semibold text-slate-200 hover:text-emerald-300 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{activeModalItem.attachmentName}</span>
                  </button>
                )}

                {activeModalItem.externalLink && (
                  <div className="pt-1">
                    <a
                      href={activeModalItem.externalLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/30 text-xs font-semibold text-blue-300 transition-colors"
                    >
                      <span>View Official Portal</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </div>
            )}

            <div className="mt-6 pt-4 border-t border-white/[0.06] text-right">
              <button
                onClick={() => setActiveModalItem(null)}
                className="px-4 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-xs font-semibold text-white transition-colors"
              >
                Close Notice
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
