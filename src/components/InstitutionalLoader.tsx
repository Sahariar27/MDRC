import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Atom } from 'lucide-react';

interface InstitutionalLoaderProps {
  isLoading: boolean;
}

export const InstitutionalLoader: React.FC<InstitutionalLoaderProps> = ({ isLoading }) => {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="institutional-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.99 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#06090e] text-slate-100 overflow-hidden"
        >
          {/* Ambient Blueprint Grid Layer */}
          <div 
            className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" 
            aria-hidden="true" 
          />

          {/* Radial Ambient Glows */}
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-1/3 left-1/2 -translate-x-1/2 translate-y-1/2 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Centerpiece Institutional Card */}
          <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-lg">
            {/* Animated Crest / Entity Icon */}
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="relative mb-6"
            >
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-blue-600/20 to-slate-900 border border-blue-500/30 flex items-center justify-center shadow-2xl shadow-blue-900/30 backdrop-blur-md">
                <Atom className="w-10 h-10 sm:w-12 sm:h-12 text-blue-400 animate-spin" style={{ animationDuration: '12s' }} />
              </div>
              <div className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center">
                <Sparkles className="w-3 h-3 text-emerald-400" />
              </div>
            </motion.div>

            {/* Tag */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-semibold tracking-widest uppercase mb-3"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span>Institutional Portal</span>
            </motion.div>

            {/* Main Title */}
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-1.5"
            >
              Multi-Disciplinary Research Centre
            </motion.h1>

            {/* University Name */}
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.25 }}
              className="text-sm sm:text-base font-semibold text-slate-400 uppercase tracking-wider mb-6"
            >
              Nagaland University — Lumami
            </motion.h2>

            {/* Progress indicator bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="w-48 h-1 bg-slate-800 rounded-full overflow-hidden relative shadow-inner"
            >
              <motion.div
                className="h-full bg-gradient-to-r from-blue-500 via-emerald-400 to-blue-500 rounded-full w-full"
                animate={{
                  x: ['-100%', '100%'],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 1.2,
                  ease: 'easeInOut',
                }}
              />
            </motion.div>

            {/* Status note */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.35 }}
              className="text-xs text-slate-500 mt-3 font-medium"
            >
              Synchronizing institutional records...
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
