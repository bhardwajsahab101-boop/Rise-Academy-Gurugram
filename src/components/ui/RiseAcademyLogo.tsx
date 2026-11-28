import React from "react";

interface RiseAcademyLogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
  lightText?: boolean;
}

export function RiseAcademyLogo({
  className = "",
  size = 44,
  showText = false,
  lightText = true,
}: RiseAcademyLogoProps) {
  return (
    <div className={`flex items-center gap-2 sm:gap-3 select-none min-w-0 ${className}`}>
      {/* Official Symbol: Orange Sunburst + Student Figure in Blue/White + Green Open Book */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform group-hover:scale-105 duration-300"
        aria-label="Rise Academy Emblem"
      >
        <defs>
          {/* Orange sunburst gradient */}
          <linearGradient id="sunburstGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fb923c" />
            <stop offset="50%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#ea580c" />
          </linearGradient>

          {/* Golden inner ring */}
          <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>

          {/* Green open book gradient */}
          <linearGradient id="greenBookGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4ade80" />
            <stop offset="50%" stopColor="#22c55e" />
            <stop offset="100%" stopColor="#15803d" />
          </linearGradient>

          {/* Navy student gradient */}
          <linearGradient id="navyStudentGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e3a8a" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>

          {/* Soft drop shadow */}
          <filter id="glowShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#ea580c" floodOpacity="0.4" />
          </filter>
        </defs>

        {/* 1. Radiating Sunburst Rays (16 rays around perimeter) */}
        <g filter="url(#glowShadow)">
          {[0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5, 180, 202.5, 225, 247.5, 270, 292.5, 315, 337.5].map(
            (angle, i) => (
              <polygon
                key={i}
                points="60,6 64,18 56,18"
                fill={i % 2 === 0 ? "#f97316" : "#f59e0b"}
                transform={`rotate(${angle} 60 60)`}
              />
            )
          )}
        </g>

        {/* 2. Main Outer Circular Sunburst Disc */}
        <circle cx="60" cy="60" r="44" fill="url(#sunburstGrad)" />

        {/* 3. Golden Yellow Inner Ring Accent */}
        <circle cx="60" cy="60" r="41" stroke="url(#goldGrad)" strokeWidth="2.5" fill="none" opacity="0.9" />

        {/* 4. White / Soft-Light Medallion Disc */}
        <circle cx="60" cy="60" r="38" fill="#ffffff" />

        {/* Subtle subtle inner perimeter track */}
        <circle cx="60" cy="60" r="36" stroke="#f1f5f9" strokeWidth="1" fill="none" />

        {/* 5. Student Figure (Head & Body with Raised Arms celebrating growth) */}
        {/* Head */}
        <circle cx="60" cy="38" r="7.5" fill="url(#navyStudentGrad)" />
        {/* White forehead / inner halo highlight */}
        <path
          d="M56 37C56 34.5 57.8 32.5 60 32.5C62.2 32.5 64 34.5 64 37"
          stroke="#ffffff"
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* Body & Celebrating Raised Arms (Blue and White) */}
        <path
          d="M44 48 C48 42, 54 45, 60 48 C66 45, 72 42, 76 48 C74 53, 71 58, 68 64 C64 68, 56 68, 52 64 C49 58, 46 53, 44 48 Z"
          fill="url(#navyStudentGrad)"
        />
        {/* White student chest highlight & shirt collar detail */}
        <path
          d="M57 48 L60 55 L63 48"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M60 55 L60 63"
          stroke="#ffffff"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* 6. Green Open Book (Spanning the base of learning) */}
        {/* Left Book Page */}
        <path
          d="M60 74 C54 70, 44 71, 38 75 C37.5 75.5, 37.5 83, 38 84 C44 80, 54 79, 60 83 Z"
          fill="url(#greenBookGrad)"
        />
        {/* Right Book Page */}
        <path
          d="M60 74 C66 70, 76 71, 82 75 C82.5 75.5, 82.5 83, 82 84 C76 80, 66 79, 60 83 Z"
          fill="url(#greenBookGrad)"
        />
        {/* Book spine & page turn lines in crisp white */}
        <path
          d="M60 73 L60 84"
          stroke="#ffffff"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M43 76 C48 74, 54 73.5, 57 75"
          stroke="#ffffff"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.8"
        />
        <path
          d="M77 76 C72 74, 66 73.5, 63 75"
          stroke="#ffffff"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.8"
        />

        {/* Bottom golden ribbon arc */}
        <path
          d="M48 88 Q60 92 72 88"
          stroke="url(#goldGrad)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>

      {/* Optional Brand Typography */}
      {showText && (
        <div className="flex flex-col min-w-0">
          <div className="flex items-center gap-1.5">
            <span
              className={`font-serif text-base sm:text-xl font-black tracking-tight leading-none truncate ${
                lightText ? "text-white" : "text-[#0b152d]"
              }`}
            >
              RISE ACADEMY
            </span>
          </div>
          <span className="text-[8px] sm:text-[10px] uppercase font-bold tracking-wider sm:tracking-widest text-[#f97316] mt-0.5 truncate hidden sm:block">
            The Best Coaching in Gurugram
          </span>
          <span className="text-[8px] uppercase font-bold tracking-wider text-[#f97316] mt-0.5 sm:hidden">
            Gurugram
          </span>
        </div>
      )}
    </div>
  );
}
