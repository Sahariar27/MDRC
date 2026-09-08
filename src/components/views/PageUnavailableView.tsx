import React from 'react';
import { useData } from '../../context/DataContext';
import { 
  EyeOff, 
  Home, 
  ArrowLeft, 
  Phone, 
  GraduationCap, 
  ShieldAlert,
  Lock
} from 'lucide-react';

interface PageUnavailableViewProps {
  categoryTitle?: string;
  itemLabel?: string;
}

export const PageUnavailableView: React.FC<PageUnavailableViewProps> = ({
  categoryTitle,
  itemLabel
}) => {
  const { navigateTo, navigateBack, activeView } = useData();

  return (
    <div 
      id="page-unavailable-view"
      className="min-h-[75vh] flex items-center justify-center px-4 py-16 sm:py-24"
    >
      <div className="w-full max-w-xl text-center space-y-8">
        {/* Status Indicator Icon */}
        <div className="relative inline-block">
          <div className="w-20 h-20 rounded-3xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mx-auto shadow-2xl shadow-amber-500/10 backdrop-blur-xl">
            <EyeOff className="w-10 h-10 text-amber-400 animate-pulse" />
          </div>
          <div className="absolute -bottom-1 -right-1 p-1.5 rounded-full bg-slate-950 border border-amber-500/30">
            <Lock className="w-3.5 h-3.5 text-amber-300" />
          </div>
        </div>

        {/* Heading and details */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-semibold">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>404 • Section Currently Unpublished / Hidden</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            This Page is Currently Unavailable
          </h1>

          <p className="text-sm sm:text-base text-slate-400 max-w-lg mx-auto leading-relaxed">
            The section you requested{' '}
            {itemLabel ? (
              <strong className="text-slate-200 font-semibold">"{itemLabel}"</strong>
            ) : categoryTitle ? (
              <strong className="text-slate-200 font-semibold">"{categoryTitle}"</strong>
            ) : (
              <strong className="text-slate-200 font-semibold">"/{activeView}"</strong>
            )}{' '}
            has been temporarily hidden from the public website by the Multi Disciplinary Research Centre administration.
          </p>

          {categoryTitle && (
            <div className="inline-block pt-1">
              <span className="text-[11px] px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] text-slate-400">
                Parent Navigation Category: <strong className="text-slate-300">{categoryTitle}</strong>
              </span>
            </div>
          )}
        </div>

        {/* Action recovery buttons */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-bold transition-all shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>Return to Homepage</span>
          </button>

          <button
            type="button"
            onClick={navigateBack}
            className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-slate-300 hover:text-white text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Go Back</span>
          </button>
        </div>

        {/* Institutional secondary links */}
        <div className="pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-center gap-4 text-xs text-slate-400">
          <button
            type="button"
            onClick={() => navigateTo('undergraduate')}
            className="inline-flex items-center gap-1.5 hover:text-blue-400 transition-colors cursor-pointer"
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Programmes</span>
          </button>

          <span>•</span>

          <button
            type="button"
            onClick={() => navigateTo('contact')}
            className="inline-flex items-center gap-1.5 hover:text-emerald-400 transition-colors cursor-pointer"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Contact Administration</span>
          </button>

          <span>•</span>

          <button
            type="button"
            onClick={() => navigateTo('admin')}
            className="inline-flex items-center gap-1.5 hover:text-amber-400 transition-colors cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Admin Portal</span>
          </button>
        </div>
      </div>
    </div>
  );
};
