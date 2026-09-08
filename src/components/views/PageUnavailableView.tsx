import React from 'react';
import { useData } from '../../context/DataContext';
import { 
  FileQuestion, 
  Home, 
  ArrowLeft, 
  Phone, 
  GraduationCap
} from 'lucide-react';

export const PageUnavailableView: React.FC = () => {
  const { navigateTo, navigateBack } = useData();

  return (
    <div 
      id="not-found-view"
      className="min-h-[75vh] flex items-center justify-center px-4 py-16 sm:py-24"
    >
      <div className="w-full max-w-lg text-center space-y-8">
        {/* 404 Visual Icon */}
        <div className="relative inline-block">
          <div className="w-24 h-24 rounded-3xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mx-auto shadow-2xl shadow-blue-500/10 backdrop-blur-xl">
            <FileQuestion className="w-12 h-12 text-blue-400" />
          </div>
        </div>

        {/* 404 Text */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300 text-xs font-semibold">
            <span>Error 404</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-mono">
            Page Not Found
          </h1>

          <p className="text-sm sm:text-base text-slate-400 max-w-md mx-auto leading-relaxed">
            The page you are looking for does not exist, has been removed, or is temporarily unavailable.
          </p>
        </div>

        {/* Action recovery buttons */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-bold transition-all shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>Go to Homepage</span>
          </button>

          <button
            type="button"
            onClick={navigateBack}
            className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-slate-300 hover:text-white text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Go Back</span>
          </button>
        </div>

        {/* Institutional quick links */}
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
            <span>Contact Information</span>
          </button>
        </div>
      </div>
    </div>
  );
};
