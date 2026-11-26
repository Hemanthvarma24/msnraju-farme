"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  animate,
} from "framer-motion";
import { Sparkles, MessageCircle, ArrowUp } from "lucide-react";

/**
 * Animated number counter that counts up smoothly when scrolled into view.
 */
export function AnimatedCounter({
  from = 0,
  to,
  suffix = "",
  prefix = "",
  duration = 2,
}: {
  from?: number;
  to: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}) {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(nodeRef, { once: true, amount: 0.5 });
  const [displayVal, setDisplayVal] = useState(from);

  useEffect(() => {
    if (!inView) return;

    const controls = animate(from, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate(value) {
        setDisplayVal(Math.round(value));
      },
    });

    return () => controls.stop();
  }, [inView, from, to, duration]);

  return (
    <span ref={nodeRef}>
      {prefix}
      {displayVal.toLocaleString()}
      {suffix}
    </span>
  );
}

/**
 * Floating Golden Grains & Spores that drift with scroll parallax.
 */
export function ScrollFloatingParticles() {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -320]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -120]);

  return (
    <div className="pointer-events-none fixed inset-0 z-[50] overflow-hidden">
      {/* Particle group 1: Golden Grains */}
      <motion.div style={{ y: y1 }} className="absolute inset-0">
        <div className="absolute top-[18%] left-[8%] w-2 h-2 rounded-full bg-[#f59e0b]/40 blur-[1px]" />
        <div className="absolute top-[32%] right-[12%] w-2.5 h-2.5 rounded-full bg-[#c5dfa3]/30 blur-[1px]" />
        <div className="absolute top-[65%] left-[15%] w-2 h-2 rounded-full bg-[#f59e0b]/35 blur-[1px]" />
        <div className="absolute top-[85%] right-[22%] w-3 h-3 rounded-full bg-[#c5dfa3]/25 blur-[1px]" />
      </motion.div>

      {/* Particle group 2: Organic Spores & Sun Dust */}
      <motion.div style={{ y: y2 }} className="absolute inset-0">
        <div className="absolute top-[25%] right-[6%] w-1.5 h-1.5 rounded-full bg-[#fcd34d]/50" />
        <div className="absolute top-[48%] left-[5%] w-2 h-2 rounded-full bg-[#22c55e]/30" />
        <div className="absolute top-[72%] right-[10%] w-1.5 h-1.5 rounded-full bg-[#f59e0b]/40" />
      </motion.div>

      {/* Particle group 3: Gentle Sunlight Orbs */}
      <motion.div style={{ y: y3 }} className="absolute inset-0">
        <div className="absolute top-[40%] right-[28%] w-3.5 h-3.5 rounded-full bg-[#c5dfa3]/20 blur-[2px]" />
        <div className="absolute top-[58%] left-[25%] w-2.5 h-2.5 rounded-full bg-[#f59e0b]/25 blur-[1px]" />
      </motion.div>
    </div>
  );
}

/**
 * Floating Interactive Live Harvest Companion Button
 */
export function FloatingHarvestCompanion() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", checkScroll, { passive: true });
    return () => window.removeEventListener("scroll", checkScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-20 md:bottom-8 right-5 z-[80] flex flex-col items-end gap-2.5 pointer-events-auto">
      {/* Scroll to Top */}
      {showScrollTop && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 10 }}
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="w-10 h-10 rounded-full bg-[#1b4d32] text-white flex items-center justify-center shadow-lg border border-white/20 hover:bg-[#0e2417] transition-all hover:scale-105"
        >
          <ArrowUp size={18} />
        </motion.button>
      )}

      {/* Live WhatsApp Floating Button with pulsing green badge */}
      <motion.a
        href="https://wa.me/919876543210?text=Hi%20MSN%20Farms%2C%20I%20would%20like%20to%20order%20farm-fresh%20poultry%20and%20eggs"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0.9, x: 20 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        whileHover={{ scale: 1.04, y: -2 }}
        whileTap={{ scale: 0.98 }}
        className="hidden sm:flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#1b4d32] text-white shadow-2xl border border-[#c5dfa3]/30 backdrop-blur-md group"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22c55e] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-[#22c55e]"></span>
        </span>
        <span className="text-xs font-bold text-white group-hover:text-[#c5dfa3] transition-colors">
          Harvest Ready · WhatsApp
        </span>
        <div className="w-6 h-6 rounded-full bg-[#25d366] flex items-center justify-center text-white">
          <MessageCircle size={14} />
        </div>
      </motion.a>
    </div>
  );
}
