import React, { useState, useEffect, useRef, TouchEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useData } from '../context/DataContext';
import { ChevronLeft, ChevronRight, Image as ImageIcon, Sparkles, SlidersHorizontal } from 'lucide-react';

export const ImageSlider: React.FC = () => {
  const { sliderImages, setActiveView } = useData();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const total = sliderImages.length;
  const currentImage = sliderImages[currentIndex] || sliderImages[0];

  // Auto sliding
  useEffect(() => {
    if (isPaused || total <= 1) return;

    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 5500);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [currentIndex, isPaused, total]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  const handleTouchStart = (e: TouchEvent) => {
    setIsPaused(true);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    setIsPaused(false);
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      handleNext();
    } else if (isRightSwipe) {
      handlePrev();
    }

    setTouchStart(null);
    setTouchEnd(null);
  };

  return (
    <section 
      id="section-image-slider" 
      className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 sm:mb-16"
      aria-label="Homepage Feature Image Carousel"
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
                    alt={`${currentImage.slotNumber}: ${currentImage.title}`}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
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

                    <div className="mt-4 pt-3 border-t border-white/[0.06] text-[11px] text-slate-400 flex items-center gap-1.5">
                      <SlidersHorizontal className="w-3 h-3 text-blue-400" />
                      <span>Configurable via CMS • Slot {currentImage.slotNumber}</span>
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

          {/* Mobile Swipe Hint or CMS Shortcut */}
          <button
            onClick={() => setActiveView('admin')}
            className="text-[11px] sm:text-xs text-slate-400 hover:text-blue-300 transition-colors flex items-center gap-1 cursor-pointer font-medium"
          >
            <SlidersHorizontal className="w-3 h-3 text-blue-400" />
            <span className="hidden sm:inline">Manage Images</span>
            <span className="sm:hidden">CMS</span>
          </button>
        </div>
      </div>
    </section>
  );
};
