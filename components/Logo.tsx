"use client";

import React from "react";
import Link from "next/link";

interface LogoProps {
  variant?: "full" | "compact" | "mark";
  theme?: "dark" | "light" | "header";
  className?: string;
  onClick?: () => void;
}

export default function Logo({
  variant = "full",
  theme = "header",
  className = "",
  onClick,
}: LogoProps) {
  const isLight = theme === "light"; // on dark backgrounds

  return (
    <Link
      href="/"
      onClick={onClick}
      className={`inline-flex items-center gap-3 group transition-transform duration-200 hover:scale-[1.02] ${className}`}
      aria-label="MSN Farms Home"
    >
      {/* Artisan Emblem Mark */}
      <div className="relative w-11 h-11 md:w-12 md:h-12 rounded-2xl p-[1.5px] bg-gradient-to-br from-[#c5dfa3] via-[#f59e0b] to-[#1b4d32] shadow-[0_4px_16px_rgba(27,77,50,0.3)] shrink-0 overflow-hidden">
        <div className="w-full h-full rounded-[14px] bg-gradient-to-br from-[#0e2417] via-[#163c26] to-[#0a1a10] flex items-center justify-center relative overflow-hidden">
          {/* Subtle sunrise radial glow */}
          <div className="absolute -top-3 inset-x-0 h-6 bg-gradient-to-b from-[#f59e0b]/30 to-transparent blur-sm" />

          {/* Custom Vector Icon: Sun, Rolling Pasture Hills & Heritage Bird Silhouette */}
          <svg
            viewBox="0 0 48 48"
            className="w-8 h-8 drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]"
            fill="none"
          >
            {/* Sunrise Rays */}
            <circle cx="24" cy="18" r="7" fill="#f59e0b" opacity="0.85" />
            <path
              d="M 24 7 L 24 10 M 16 11 L 18 13 M 32 11 L 30 13"
              stroke="#fcd34d"
              strokeWidth="1.5"
              strokeLinecap="round"
            />

            {/* Rolling Pasture Hills */}
            <path
              d="M 4 36 Q 14 28 26 31 Q 38 34 44 29 L 44 44 L 4 44 Z"
              fill="#2c6e49"
              opacity="0.9"
            />
            <path
              d="M 4 39 Q 18 33 30 35 Q 38 36 44 33 L 44 44 L 4 44 Z"
              fill="#1b4d32"
            />

            {/* Proud Heritage Rooster / Bird Silhouette in Golden Amber */}
            <g transform="translate(14, 13) scale(0.48)">
              {/* Comb */}
              <path
                d="M 17 4 C 18 1, 22 1, 23 4 C 24 1, 28 2, 27 6"
                stroke="#ef4444"
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
              />
              {/* Head & Beak */}
              <path
                d="M 16 7 Q 21 5 24 8 L 29 9 L 24 12 Q 22 15 20 17 L 17 22 Q 13 22 12 18 Q 12 11 16 7 Z"
                fill="#fcd34d"
              />
              {/* Plump Body & Wing */}
              <path
                d="M 14 18 Q 7 16 4 11 Q 5 20 9 24 Q 13 28 21 28 Q 28 27 27 21 Q 23 18 17 19 Z"
                fill="#f59e0b"
              />
              {/* Tail Plumes */}
              <path
                d="M 7 17 C 2 12, 1 6, 5 3 C 6 8, 8 13, 11 16 Z"
                fill="#c5dfa3"
              />
              <path
                d="M 5 18 C 0 16, 0 10, 3 8 C 5 11, 7 15, 9 18 Z"
                fill="#86efac"
              />
            </g>

            {/* Wheat / Seed Sprout on the left */}
            <path
              d="M 10 38 Q 12 30 16 26"
              stroke="#c5dfa3"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <circle cx="16" cy="25" r="1.5" fill="#fcd34d" />
            <circle cx="13" cy="28" r="1.3" fill="#c5dfa3" />
          </svg>

          {/* Inner border sheen */}
          <div className="absolute inset-0 rounded-[14px] border border-white/10 pointer-events-none" />
        </div>
      </div>

      {/* Typography: MSN FARMS */}
      {variant !== "mark" && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5 leading-none">
            <span
              className={`font-black text-2xl md:text-[26px] tracking-tight font-serif ${
                isLight ? "text-white" : "text-[#0e2417]"
              }`}
            >
              MSN
            </span>
            <span className="font-extrabold text-2xl md:text-[26px] tracking-tight text-[#2c6e49] font-serif">
              FARMS
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#f59e0b] -mt-2 animate-pulse" />
          </div>
          <span
            className={`text-[9px] md:text-[9.5px] font-extrabold tracking-[0.24em] uppercase mt-1 ${
              isLight ? "text-[#c5dfa3]" : "text-[#2c6e49]"
            }`}
          >
            Pasture Poultry &amp; Eggs
          </span>
        </div>
      )}
    </Link>
  );
}
