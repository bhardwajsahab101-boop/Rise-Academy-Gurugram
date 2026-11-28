import React from "react";
import Image from "next/image";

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
      {/* Official Rise Academy Logo (Supplied by Academy Leadership) */}
      <div
        className="relative shrink-0 overflow-hidden rounded-full shadow-md transition-transform group-hover:scale-105 duration-300 ring-1 ring-amber-500/30"
        style={{ width: size, height: size }}
      >
        <Image
          src="/images/academy-logo.jpeg"
          alt="Rise Academy Official Logo"
          width={size * 2}
          height={size * 2}
          className="h-full w-full object-cover rounded-full"
          priority
        />
      </div>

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
