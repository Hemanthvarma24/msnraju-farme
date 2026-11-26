"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sun, ShieldCheck, ThermometerSnowflake, Sparkles } from "lucide-react";

/**
 * Top viewport scroll progress bar with spring physics.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="fixed top-0 left-0 right-0 h-[3px] z-[200] bg-gradient-to-r from-[#2c6e49] via-[#c5dfa3] to-[#f59e0b] pointer-events-none"
    />
  );
}

/**
 * Interactive 3D tilt & scroll-depth wrapper for the Hero visual card.
 */
export function Hero3DCard({ children }: { children: React.ReactNode }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    stiffness: 150,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 150,
    damping: 20,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div style={{ perspective: "1200px" }}>
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        initial={{ opacity: 0, y: 30, rotateY: -8, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, rotateY: 0, scale: 1 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="hero-visual-card"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * 3D Scroll-Driven Showcase Stage:
 * Smoothly rotates from 24deg perspective tilt into a crisp flat showcase as the user scrolls,
 * with layered 3D floating telemetry badges and dynamic light sheen.
 */
export function Pasture3DScrollStage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.5,
  });

  const rotateX = useTransform(smoothProgress, [0.05, 0.45, 0.85], [26, 0, -8]);
  const rotateY = useTransform(smoothProgress, [0.05, 0.45, 0.85], [-6, 0, 4]);
  const scale = useTransform(smoothProgress, [0.05, 0.45, 0.85], [0.86, 1, 0.96]);
  const titleY = useTransform(smoothProgress, [0.05, 0.45], [50, -10]);
  const titleOpacity = useTransform(smoothProgress, [0.05, 0.25], [0.4, 1]);
  const badgeZ = useTransform(smoothProgress, [0.1, 0.5], [20, 65]);
  const sheenX = useTransform(smoothProgress, [0.1, 0.7], ["-100%", "140%"]);

  return (
    <section
      ref={containerRef}
      className="relative bg-[#09180e] text-white overflow-hidden py-20 md:py-28 border-y border-white/10"
    >
      {/* Subtle radial pasture glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 45%, rgba(44, 110, 73, 0.28) 0%, transparent 70%)",
        }}
      />

      <div className="container relative z-10">
        {/* Scroll-linked 3D Heading */}
        <motion.div
          style={{ y: titleY, opacity: titleOpacity }}
          className="max-w-4xl mx-auto text-center mb-10 md:mb-14"
        >
          <span className="eyebrow eyebrow-light mb-3 inline-flex items-center gap-2">
            <Sparkles size={13} /> 35 ACRES OF UNCONFINED TELANGANA PASTURE
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight font-serif">
            Where Open Sunlight Meets{" "}
            <span className="italic text-[#c5dfa3] font-medium block md:inline">
              Living Nutrition
            </span>
          </h2>
          <p className="text-sm md:text-base text-[#bfd1c5] max-w-2xl mx-auto mt-4 leading-relaxed">
            Every dawn at 5:30 AM, our flocks step onto fresh, chemical-free grass. Scroll to explore the
            real-time standards behind every golden yolk and tender cut.
          </p>
        </motion.div>

        {/* 3D Perspective Stage */}
        <div style={{ perspective: "1400px" }} className="max-w-5xl mx-auto">
          <motion.div
            style={{
              rotateX,
              rotateY,
              scale,
              transformStyle: "preserve-3d",
              boxShadow:
                "0 35px 80px -15px rgba(0, 0, 0, 0.75), 0 0 0 1px rgba(197, 223, 163, 0.22)",
            }}
            className="relative rounded-[28px] overflow-hidden bg-[#102619] p-2 md:p-3"
          >
            {/* Dynamic light sheen across the 3D surface */}
            <motion.div
              style={{ x: sheenX }}
              className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[-20deg] z-20"
            />

            <div className="relative h-[340px] sm:h-[430px] md:h-[520px] w-full rounded-[20px] overflow-hidden">
              <Image
                src="/images/farm-aerial-pasture.jpg"
                alt="35 acres of open green pasture freedom at MSN Farms"
                fill
                className="object-cover object-center"
                draggable={false}
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09180e]/95 via-[#09180e]/30 to-transparent" />

              {/* Floating 3D Telemetry Chips */}
              <motion.div
                style={{ translateZ: badgeZ }}
                className="hidden md:flex absolute top-6 left-6 gap-3 z-20"
              >
                <div className="bg-[#0e2417]/85 backdrop-blur-md border border-[#c5dfa3]/30 px-4 py-2 rounded-full flex items-center gap-2 text-xs font-semibold text-[#c5dfa3]">
                  <Sun size={14} /> 10+ Hrs Daily Sunlight
                </div>
                <div className="bg-[#0e2417]/85 backdrop-blur-md border border-white/15 px-4 py-2 rounded-full flex items-center gap-2 text-xs font-semibold text-white">
                  <ShieldCheck size={14} className="text-[#c5dfa3]" /> Zero Synthetic Hormones
                </div>
              </motion.div>

              <motion.div
                style={{ translateZ: badgeZ }}
                className="hidden md:flex absolute top-6 right-6 bg-[#0e2417]/85 backdrop-blur-md border border-[#f59e0b]/40 px-4 py-2 rounded-full items-center gap-2 text-xs font-semibold text-[#fcd34d] z-20"
              >
                <ThermometerSnowflake size={14} /> 4°C Cold-Chain Dispatch
              </motion.div>

              {/* Bottom Glass Info Bar */}
              <div className="absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:right-6 bg-[#0e2417]/85 backdrop-blur-xl p-4 md:p-6 rounded-2xl border border-white/15 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 z-20">
                <div>
                  <span className="text-[11px] font-extrabold text-[#c5dfa3] uppercase tracking-[0.16em] block mb-1">
                    TELANGANA HERITAGE STANDARD
                  </span>
                  <p className="text-sm md:text-lg font-semibold text-white">
                    3× Higher Omega-3 &amp; Carotenoids · Harvested at 6 AM · At Your Doorstep by 8 AM
                  </p>
                </div>
                <Link
                  href="/products"
                  className="btn btn-primary text-xs md:text-sm py-3 px-5 shrink-0"
                >
                  Explore Fresh Harvests <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/**
 * 3D Parallax & Perspective Page Hero Banner for all inner menu pages.
 */
export function PageHero3D({
  eyebrow,
  title,
  highlight,
  description,
  bgImage,
  badge,
}: {
  eyebrow: React.ReactNode;
  title: string;
  highlight: string;
  description: string;
  bgImage: string;
  badge?: { label: string; value: string };
}) {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "24%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.14]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0px", "36px"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  return (
    <section ref={heroRef} className="page-hero">
      <motion.div
        className="page-hero-bg"
        style={{
          backgroundImage: `url('${bgImage}')`,
          y: bgY,
          scale: bgScale,
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 80% 30%, rgba(197, 223, 163, 0.16) 0%, transparent 55%)",
        }}
      />
      <div className="container" style={{ perspective: "1200px" }}>
        <motion.div
          style={{ y: contentY, opacity: contentOpacity, transformStyle: "preserve-3d" }}
          initial={{ opacity: 0, y: 24, rotateX: 10 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-8"
        >
          <div className="max-w-2xl">
            <span className="eyebrow eyebrow-light">{eyebrow}</span>
            <h1>
              {title}
              <br />
              <em>{highlight}</em>
            </h1>
            <p>{description}</p>
          </div>

          {badge && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotateY: -12 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4, rotateY: 4 }}
              className="shrink-0 bg-[#0e2417]/80 backdrop-blur-xl border border-[#c5dfa3]/30 rounded-2xl px-6 py-4 shadow-2xl"
              style={{ transformStyle: "preserve-3d" }}
            >
              <span className="block text-[10px] font-extrabold tracking-[0.18em] uppercase text-[#c5dfa3]">
                {badge.label}
              </span>
              <b className="block text-xl md:text-2xl font-serif text-white mt-1">
                {badge.value}
              </b>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

/**
 * Scroll-triggered 3D entrance wrapper for cards, sections, and feature blocks.
 */
export function Scroll3DReveal({
  children,
  delay = 0,
  className = "",
  hoverTilt = false,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  hoverTilt?: boolean;
}) {
  return (
    <div style={{ perspective: "1100px" }} className={className}>
      <motion.div
        initial={{ opacity: 0, y: 36, rotateX: 14, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.18 }}
        whileHover={
          hoverTilt
            ? {
                y: -6,
                rotateX: 2,
                rotateY: -2,
                transition: { duration: 0.25 },
              }
            : undefined
        }
        transition={{
          duration: 0.65,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{ transformStyle: "preserve-3d", height: "100%" }}
      >
        {children}
      </motion.div>
    </div>
  );
}
