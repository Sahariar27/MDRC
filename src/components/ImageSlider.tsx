import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useData } from '../context/DataContext';
import { ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';

export const ImageSlider: React.FC = () => {
  const { sliderImages, isInitialLoading } = useData();
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const total = sliderImages.length;

  // Auto-advance every 5 seconds unless hovered/focused
  useEffect(() => {
    if (isPaused || total <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % total);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused, total]);

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + total) % total);
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % total);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current !== null && touchEndX.current !== null) {
      const distance = touchStartX.current - touchEndX.current;
      const isSwipe = Math.abs(distance) > 50;
      if (isSwipe) {
        if (distance > 0) {
          handleNext();
        } else {
          handlePrev();
        }
      }
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  // Skeleton loading state for fresh browsers while fetching initial records
  if (isInitialLoading) {
    return (
      <section 
        id="section-image-slider-skeleton" 
        className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 sm:mb-16"
        aria-label="Loading Campus & Laboratory Showcase"
      >
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-slate-950/80 border border-white/[0.08] shadow-[0_12px_44px_0_rgba(0,0,0,0.6)]">
          <div className="relative w-full aspect-[4/3] sm:aspect-[16/9] md:aspect-[21/9] min-h-[300px] sm:min-h-[380px] flex items-center justify-center overflow-hidden bg-slate-900/60 animate-pulse">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:2.5rem_2.5rem] opacity-40" />
            <div className="relative z-10 flex flex-col items-center text-center p-6">
              <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-400/60 flex items-center justify-center mb-4">
                <ImageIcon className="w-7 h-7 animate-pulse" />
              </div>
              <div className="h-4 w-32 bg-slate-800/80 rounded-full mb-3" />
              <div className="h-5 w-56 bg-slate-800/60 rounded-full mb-2" />
              <div className="h-3 w-40 bg-slate-800/40 rounded-full" />
            </div>
          </div>
          <div className="px-4 sm:px-6 py-3.5 bg-slate-950/90 border-t border-white/[0.06] flex items-center justify-between gap-4">
            <div className="h-4 w-16 bg-slate-800/60 rounded" />
            <div className="flex space-x-2">
              <div className="w-6 h-1.5 bg-blue-500/40 rounded-full" />
              <div className="w-2 h-1.5 bg-slate-800 rounded-full" />
              <div className="w-2 h-1.5 bg-slate-800 rounded-full" />
            </div>
            <div className="h-3 w-28 bg-slate-800/40 rounded" />
          </div>
        </div>
      </section>
    );
  }

  if (total === 0) return null;

  const currentImage = sliderImages[currentIndex];

  return (
    <section 
      id="section-image-slider" 
      className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 sm:mb-16"
      aria-label="Campus & Laboratory Image Showcase"
    >
      {/* Slider Frame */}
      <div 
        className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-slate-950/80 border border-white/[0.08] shadow-[0_12px_44px_0_rgba(0,0,0,0.6)] group"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Aspect Ratio Container (16:9 on desktop, 4:3 on mobile) */}
        <div className="relative w-full aspect-[4/3] sm:aspect-[16/9] md:aspect-[21/9] min-h-[300px] sm:min-h-[380px] flex items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentImage.id}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 w-full h-full flex flex-col items-center justify-center p-6 sm:p-10 select-none"
            >
              {currentImage.imageUrl ? (
                <div className="absolute inset-0 w-full h-full">
                  <img
                    src={currentImage.imageUrl}
                    alt={currentImage.title ? `${currentImage.title} - Multidisciplinary Research Centre (MDRC), Nagaland University` : 'Campus facility and laboratory at MDRC, Nagaland University'}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ) : (
                /* Empty Placeholder Canvas */
                <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-slate-900/90 via-[#0a0d16] to-[#06080e] flex flex-col items-center justify-center p-6 text-center">
                  {/* Subtle Background Blueprint Grid */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:2.5rem_2.5rem] opacity-30"></div>
                  
                  {/* Frosted Frame */}
                  <div className="relative z-10 max-w-lg px-6 py-8 rounded-2xl bg-white/[0.03] border border-white/[0.07] backdrop-blur-md flex flex-col items-center">
                    <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center mb-4 shadow-inner">
                      <ImageIcon className="w-7 h-7" />
                    </div>

                    {/* Prominent Slot Number */}
                    <div className="inline-block px-4 py-1.5 rounded-full bg-blue-600/20 border border-blue-400/30 text-blue-300 font-mono text-sm sm:text-base font-bold tracking-widest mb-3">
                      {currentImage.slotNumber}
                    </div>

                    <h4 className="text-white text-base sm:text-lg font-semibold tracking-tight text-balance mb-2">
                      {currentImage.title}
                    </h4>

                    {currentImage.caption && (
                      <p className="text-slate-400 text-xs sm:text-sm font-normal text-balance">
                        {currentImage.caption}
                      </p>
                    )}

                    <div className="mt-4 pt-3 border-t border-white/[0.06] text-[11px] text-slate-400">
                      <span>Multi-Disciplinary Research Centre • Nagaland University</span>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Desktop Left / Right Navigation Arrows */}
          <button
            id="slider-prev-button"
            onClick={handlePrev}
            aria-label="Previous image"
            className="hidden sm:flex absolute left-4 z-20 w-11 h-11 rounded-xl bg-slate-900/60 hover:bg-slate-900/90 active:scale-95 border border-white/10 backdrop-blur-md text-slate-300 hover:text-white items-center justify-center transition-all cursor-pointer shadow-lg"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <button
            id="slider-next-button"
            onClick={handleNext}
            aria-label="Next image"
            className="hidden sm:flex absolute right-4 z-20 w-11 h-11 rounded-xl bg-slate-900/60 hover:bg-slate-900/90 active:scale-95 border border-white/10 backdrop-blur-md text-slate-300 hover:text-white items-center justify-center transition-all cursor-pointer shadow-lg"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Bottom Status Bar: Counter, Progress, Quick Tabs */}
        <div className="px-4 sm:px-6 py-3.5 bg-slate-950/90 border-t border-white/[0.06] backdrop-blur-md flex items-center justify-between gap-4">
          {/* Number Indicator: 01 / 05 */}
          <div className="flex items-center space-x-2">
            <span className="font-mono text-sm sm:text-base font-bold text-blue-400">
              {currentIndex + 1 < 10 ? `0${currentIndex + 1}` : currentIndex + 1}
            </span>
            <span className="text-slate-600 font-mono text-xs">/</span>
            <span className="font-mono text-xs text-slate-400">
              {total < 10 ? `0${total}` : total}
            </span>
            <span className="hidden md:inline text-xs text-slate-400 ml-2 font-medium">
              ({currentImage.slotNumber})
            </span>
          </div>

          {/* Progress Indicator Dots / Pills */}
          <div className="flex items-center space-x-1.5 sm:space-x-2">
            {sliderImages.map((img, idx) => (
              <button
                key={img.id}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Jump to ${img.slotNumber}`}
                className={`transition-all rounded-full h-1.5 ${
                  idx === currentIndex
                    ? 'w-6 sm:w-8 bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]'
                    : 'w-2 bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>

          {/* Institutional Highlights Badge / Dynamic per-image showcase text */}
          <div className="text-[11px] sm:text-xs text-slate-400 font-medium select-none min-h-[1.25rem] flex items-center justify-end">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentImage.id + (currentImage.showcaseText || 'default')}
                initial={{ opacity: 0, y: 3 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -3 }}
                transition={{ duration: 0.25 }}
                className="truncate max-w-[180px] sm:max-w-xs md:max-w-sm text-right"
              >
                {currentImage.showcaseText ? (
                  <span className="text-slate-300 font-medium tracking-wide">
                    {currentImage.showcaseText}
                  </span>
                ) : (
                  <>
                    <span className="hidden sm:inline">Research & Academic Showcase</span>
                    <span className="sm:hidden">MDRC Showcase</span>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
