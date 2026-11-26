"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function SplashScreen() {
  const [show, setShow] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Smooth progress increment
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 5;
      });
    }, 70);

    // Auto-dismiss smoothly after 1.8 seconds
    const timer = setTimeout(() => {
      setShow(false);
    }, 1800);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="cute-splash"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 0.92,
            filter: "blur(6px)",
            transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
          }}
          onClick={() => setShow(false)}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-md p-4 select-none cursor-pointer"
        >
          {/* Small & Cute Modal Card */}
          <motion.div
            initial={{ scale: 0.85, y: 15, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 10, opacity: 0 }}
            transition={{ type: "spring", damping: 22, stiffness: 320 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[290px] rounded-3xl bg-gradient-to-b from-[#0e2c1c] via-[#091f14] to-[#06150d] border border-[#2d7a4f]/40 p-6 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)] flex flex-col items-center text-center overflow-hidden"
          >
            {/* Ambient warm glow behind chick */}
            <div
              className="pointer-events-none absolute w-40 h-40 rounded-full blur-3xl opacity-35"
              style={{
                background: "radial-gradient(circle, #f59e0b 0%, #22c55e 60%, transparent 80%)",
                top: "15%",
              }}
            />

            {/* Cute Animated SVG: Adorable Baby Chick Pecking Seeds */}
            <div className="relative w-36 h-36 flex items-center justify-center my-1">
              <svg
                viewBox="0 0 160 160"
                className="w-full h-full overflow-visible drop-shadow-[0_10px_20px_rgba(0,0,0,0.35)]"
              >
                <defs>
                  {/* Chick Yellow Gradient */}
                  <linearGradient id="cuteChickYellow" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#fffbeb" />
                    <stop offset="35%" stopColor="#fef08a" />
                    <stop offset="100%" stopColor="#f59e0b" />
                  </linearGradient>

                  {/* Chick Belly Gradient */}
                  <linearGradient id="cuteChickBelly" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#fef9c3" />
                    <stop offset="100%" stopColor="#fde047" />
                  </linearGradient>

                  {/* Bowl Gradient */}
                  <linearGradient id="bowlGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#92400e" />
                    <stop offset="100%" stopColor="#451a03" />
                  </linearGradient>

                  {/* Golden Grain Gradient */}
                  <linearGradient id="grainGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#fef08a" />
                    <stop offset="100%" stopColor="#f59e0b" />
                  </linearGradient>
                </defs>

                {/* Ground Grass Patch */}
                <ellipse cx="80" cy="138" rx="60" ry="8" fill="#143b24" />
                <ellipse cx="80" cy="138" rx="46" ry="5.5" fill="#1b4d32" />

                {/* Little sprouting pasture blades */}
                <path d="M 32 138 Q 28 128 24 126 M 34 138 Q 36 127 40 125" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" fill="none" />
                <path d="M 128 138 Q 132 128 136 126 M 126 138 Q 124 127 120 125" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" fill="none" />

                {/* ================= CUTE BABY CHICK ================= */}
                <g id="chick-character">
                  {/* Tiny Orange Feet */}
                  <g stroke="#ea580c" strokeWidth="2.5" strokeLinecap="round">
                    <path d="M 62 122 L 60 137 M 60 137 L 54 137 M 60 137 L 65 137" />
                    <path d="M 76 122 L 75 137 M 75 137 L 69 137 M 75 137 L 80 137" />
                  </g>

                  {/* Body with Gentle Happy Hop */}
                  <motion.g
                    animate={{ y: [0, -3.5, 0] }}
                    transition={{ repeat: Infinity, duration: 0.6, ease: "easeInOut" }}
                  >
                    {/* Tiny Feather Tail wagging */}
                    <motion.path
                      d="M 46 102 C 38 98, 34 94, 38 88 C 43 92, 46 98, 50 102 Z"
                      fill="#f59e0b"
                      animate={{ rotate: [-6, 6, -6] }}
                      transition={{ repeat: Infinity, duration: 0.35, ease: "easeInOut" }}
                      style={{ transformOrigin: "48px 100px" }}
                    />

                    {/* Round Chubby Body */}
                    <ellipse cx="68" cy="104" rx="24" ry="20" fill="url(#cuteChickYellow)" />
                    {/* Fluffy Belly Accent */}
                    <ellipse cx="72" cy="107" rx="17" ry="14" fill="url(#cuteChickBelly)" opacity="0.9" />

                    {/* Flapping Wing */}
                    <motion.g
                      animate={{ rotate: [0, -18, 0, -16, 0] }}
                      transition={{ repeat: Infinity, duration: 0.45, ease: "easeInOut" }}
                      style={{ transformOrigin: "58px 102px" }}
                    >
                      <path
                        d="M 56 102 Q 68 96 74 104 Q 66 114 56 102 Z"
                        fill="#f59e0b"
                        stroke="#d97706"
                        strokeWidth="1"
                      />
                    </motion.g>
                  </motion.g>

                  {/* Head & Beak Pecking Down Into Seed Bowl */}
                  <motion.g
                    animate={{
                      rotate: [0, 26, 2, 30, 0],
                      y: [0, 10, 0, 12, 0],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 0.65,
                      ease: "easeInOut",
                    }}
                    style={{ transformOrigin: "78px 94px" }}
                  >
                    {/* Fluffy Down Tufts on Head */}
                    <path
                      d="M 80 66 Q 78 57 82 55 Q 86 62 84 67"
                      stroke="#f59e0b"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <path
                      d="M 84 66 Q 86 58 90 58 Q 90 64 87 68"
                      stroke="#f59e0b"
                      strokeWidth="2"
                      strokeLinecap="round"
                      fill="none"
                    />

                    {/* Big Round Cute Head */}
                    <circle cx="86" cy="80" r="19" fill="url(#cuteChickYellow)" />

                    {/* Soft Rosy Blush Cheek */}
                    <ellipse cx="88" cy="88" rx="5" ry="3" fill="#fb7185" opacity="0.65" />

                    {/* Cute Big Sparkling Eye */}
                    <g id="sparkle-eye">
                      <circle cx="94" cy="78" r="4.2" fill="#0f172a" />
                      {/* White shine highlights */}
                      <circle cx="95.5" cy="76.5" r="1.6" fill="#ffffff" />
                      <circle cx="92.5" cy="79.5" r="0.8" fill="#ffffff" />
                    </g>

                    {/* Cute Orange Beak */}
                    <polygon
                      points="101,80 114,86 101,90"
                      fill="#ea580c"
                      stroke="#c2410c"
                      strokeWidth="0.8"
                    />
                  </motion.g>
                </g>

                {/* ================= FEED BOWL & GRAINS ================= */}
                <g id="feed-bowl">
                  {/* Rustic Feed Dish */}
                  <path
                    d="M 100 132 C 100 137, 128 137, 128 132 L 126 127 C 126 125, 102 125, 102 127 Z"
                    fill="url(#bowlGrad)"
                    stroke="#271005"
                    strokeWidth="1.2"
                  />
                  {/* Golden Seed Mound in Dish */}
                  <ellipse cx="114" cy="127" rx="12" ry="3.5" fill="url(#grainGrad)" />
                  <circle cx="109" cy="126" r="1.5" fill="#fef08a" />
                  <circle cx="114" cy="128" r="1.6" fill="#f59e0b" />
                  <circle cx="119" cy="126" r="1.4" fill="#fef08a" />

                  {/* Ground Seeds */}
                  <circle cx="96" cy="136" r="1.5" fill="#f59e0b" />
                  <circle cx="103" cy="137" r="1.3" fill="#fef08a" />
                  <circle cx="131" cy="136" r="1.4" fill="#f59e0b" />
                </g>

                {/* Bouncing Grains/Crumbs from Pecking */}
                <motion.circle
                  cx="110"
                  cy="124"
                  r="2"
                  fill="#fef08a"
                  animate={{
                    y: [0, -14, 0],
                    x: [0, -6, 0],
                    opacity: [0.6, 1, 0.4],
                    scale: [0.8, 1.4, 0.8],
                  }}
                  transition={{ repeat: Infinity, duration: 0.5, ease: "easeInOut" }}
                />
                <motion.circle
                  cx="118"
                  cy="124"
                  r="2.2"
                  fill="#f59e0b"
                  animate={{
                    y: [0, -18, 0],
                    x: [0, 5, 0],
                    opacity: [0.7, 1, 0.5],
                    scale: [0.9, 1.5, 0.9],
                  }}
                  transition={{ repeat: Infinity, duration: 0.65, ease: "easeInOut" }}
                />

                {/* Little Floating Cute Hearts/Stars */}
                <motion.path
                  d="M 112 70 C 112 66, 107 64, 105 68 C 103 64, 98 66, 98 70 C 98 76, 105 80, 105 80 C 105 80, 112 76, 112 70 Z"
                  fill="#fb7185"
                  opacity="0.8"
                  animate={{
                    y: [0, -16, -24],
                    x: [0, 4, 8],
                    opacity: [0, 0.85, 0],
                    scale: [0.6, 1, 0.4],
                  }}
                  transition={{ repeat: Infinity, duration: 1.4, ease: "easeOut" }}
                />
              </svg>
            </div>

            {/* Cute Typography & Brand */}
            <div className="mt-1">
              <span className="text-[11px] font-black uppercase tracking-[0.25em] text-[#c5dfa3]">
                MSN FARMS
              </span>
              <p className="text-xs text-white/80 font-medium mt-0.5">
                Chicks eating fresh grains...
              </p>
            </div>

            {/* Slender Cute Progress Bar */}
            <div className="w-full mt-3.5 px-3">
              <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden border border-white/10 p-[1px]">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#22c55e] via-[#c5dfa3] to-[#f59e0b]"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: "easeOut" }}
                />
              </div>
              <div className="flex justify-between items-center text-[10px] text-white/50 font-medium mt-1.5">
                <span>Natural &amp; Fresh</span>
                <span className="text-[#c5dfa3] font-semibold">{progress}%</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
