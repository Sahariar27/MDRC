import React, { useEffect, useRef } from 'react';

interface AnimatedClockProps {
  className?: string;
  size?: number | string;
}

export const AnimatedClock: React.FC<AnimatedClockProps> = ({ 
  className = "w-10 h-10",
  size
}) => {
  const hourRef = useRef<SVGGElement>(null);
  const minuteRef = useRef<SVGGElement>(null);
  const secondRef = useRef<SVGGElement>(null);

  useEffect(() => {
    let animFrameId: number;

    const updateClock = () => {
      const now = new Date();
      const ms = now.getMilliseconds();
      const seconds = now.getSeconds() + ms / 1000;
      const minutes = now.getMinutes() + seconds / 60;
      const hours = (now.getHours() % 12) + minutes / 60;

      const secondAngle = seconds * 6;       // 360 / 60 = 6 deg/sec
      const minuteAngle = minutes * 6;       // 360 / 60 = 6 deg/min
      const hourAngle = hours * 30;          // 360 / 12 = 30 deg/hour

      if (secondRef.current) {
        secondRef.current.setAttribute('transform', `rotate(${secondAngle.toFixed(2)} 50 50)`);
      }
      if (minuteRef.current) {
        minuteRef.current.setAttribute('transform', `rotate(${minuteAngle.toFixed(2)} 50 50)`);
      }
      if (hourRef.current) {
        hourRef.current.setAttribute('transform', `rotate(${hourAngle.toFixed(2)} 50 50)`);
      }

      animFrameId = requestAnimationFrame(updateClock);
    };

    updateClock();

    return () => {
      cancelAnimationFrame(animFrameId);
    };
  }, []);

  // Initial calculation for static render before JS animation kicks in
  const initialDate = new Date();
  const initSec = initialDate.getSeconds();
  const initMin = initialDate.getMinutes() + initSec / 60;
  const initHr = (initialDate.getHours() % 12) + initMin / 60;

  // 12 hour tick marks
  const hourTicks = Array.from({ length: 12 }, (_, i) => i * 30);
  // 60 minute subtle tick marks (excluding the 12 hour positions)
  const minuteTicks = Array.from({ length: 60 }, (_, i) => i * 6).filter(deg => deg % 30 !== 0);

  return (
    <svg
      className={`select-none ${className}`}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      shapeRendering="geometricPrecision"
      aria-label="Live Real-time Clock"
      role="img"
    >
      {/* Definitions for gradient depth and glow */}
      <defs>
        <radialGradient id="clockDialGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="85%" stopColor="#080d1a" />
          <stop offset="100%" stopColor="#030712" />
        </radialGradient>
        <linearGradient id="bezelGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f97316" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#ea580c" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#c2410c" stopOpacity="0.8" />
        </linearGradient>
        <filter id="handShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="1" stdDeviation="1" floodColor="#000000" floodOpacity="0.6" />
        </filter>
      </defs>

      {/* Clock Face Bezel Outer Ring */}
      <circle
        cx="50"
        cy="50"
        r="47"
        stroke="url(#bezelGrad)"
        strokeWidth="2.5"
        className="opacity-90"
      />

      {/* Inner Bezel Rim Accent */}
      <circle
        cx="50"
        cy="50"
        r="44"
        stroke="rgba(255, 255, 255, 0.08)"
        strokeWidth="1"
        fill="url(#clockDialGrad)"
      />

      {/* 60 Minute Subtle Tick Marks */}
      {minuteTicks.map((deg) => (
        <line
          key={`min-${deg}`}
          x1="50"
          y1="8"
          x2="50"
          y2="10.5"
          stroke="rgba(255, 255, 255, 0.25)"
          strokeWidth="1"
          strokeLinecap="round"
          transform={`rotate(${deg} 50 50)`}
        />
      ))}

      {/* 12 Hour Indices */}
      {hourTicks.map((deg, i) => {
        const isCardinal = i % 3 === 0; // 12, 3, 6, 9
        return (
          <line
            key={`hr-${deg}`}
            x1="50"
            y1={isCardinal ? "7.5" : "8"}
            x2="50"
            y2={isCardinal ? "14.5" : "13"}
            stroke={isCardinal ? "#f8fafc" : "#cbd5e1"}
            strokeWidth={isCardinal ? "2.6" : "1.8"}
            strokeLinecap="round"
            transform={`rotate(${deg} 50 50)`}
          />
        );
      })}

      {/* Hour Hand (Sword / Baton Style with shadow) */}
      <g
        ref={hourRef}
        transform={`rotate(${(initHr * 30).toFixed(2)} 50 50)`}
        filter="url(#handShadow)"
      >
        {/* Counterbalance Tail */}
        <line
          x1="50"
          y1="50"
          x2="50"
          y2="57"
          stroke="#f8fafc"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* Main Hour Pointer */}
        <polygon
          points="48.5,50 49,27 50,23 51,27 51.5,50"
          fill="#f8fafc"
        />
        {/* Interior Ridge Line */}
        <line
          x1="50"
          y1="25"
          x2="50"
          y2="48"
          stroke="#94a3b8"
          strokeWidth="0.8"
        />
      </g>

      {/* Minute Hand (Longer, Sleek Sword Style with shadow) */}
      <g
        ref={minuteRef}
        transform={`rotate(${(initMin * 6).toFixed(2)} 50 50)`}
        filter="url(#handShadow)"
      >
        {/* Counterbalance Tail */}
        <line
          x1="50"
          y1="50"
          x2="50"
          y2="59"
          stroke="#e2e8f0"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Main Minute Pointer */}
        <polygon
          points="48.8,50 49.3,17 50,13 50.7,17 51.2,50"
          fill="#e2e8f0"
        />
        {/* Interior Accent */}
        <line
          x1="50"
          y1="15"
          x2="50"
          y2="48"
          stroke="#64748b"
          strokeWidth="0.6"
        />
      </g>

      {/* Second Hand (Vibrant Red/Orange High-Precision Needle with Counterweight) */}
      <g
        ref={secondRef}
        transform={`rotate(${(initSec * 6).toFixed(2)} 50 50)`}
      >
        {/* Extended Needle Point */}
        <line
          x1="50"
          y1="50"
          x2="50"
          y2="10"
          stroke="#f97316"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* Counterweight Stem */}
        <line
          x1="50"
          y1="50"
          x2="50"
          y2="64"
          stroke="#f97316"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {/* Rear Counterweight Ring / Pip */}
        <circle
          cx="50"
          cy="60"
          r="2.4"
          fill="#f97316"
        />
      </g>

      {/* Center Pivot Pinion (Jewel cap and rivet layers) */}
      <circle
        cx="50"
        cy="50"
        r="3.8"
        fill="#0f172a"
        stroke="#f97316"
        strokeWidth="1.5"
      />
      <circle
        cx="50"
        cy="50"
        r="1.8"
        fill="#f97316"
      />
      <circle
        cx="49.3"
        cy="49.3"
        r="0.6"
        fill="#ffffff"
      />
    </svg>
  );
};
