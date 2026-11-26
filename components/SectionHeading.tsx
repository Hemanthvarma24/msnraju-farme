"use client";

import { motion } from "framer-motion";

export default function SectionHeading({
  eyebrow,
  title,
  text,
  light = false,
  className = "",
}: {
  eyebrow: string;
  title: string;
  text?: string;
  light?: boolean;
  className?: string;
}) {
  const isLeft = className.includes("text-left");

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`section-heading ${light ? "light" : ""} ${className}`.trim()}
    >
      <span
        className={`eyebrow ${light ? "eyebrow-light" : ""}`}
        style={{
          padding: "5px 14px",
          borderRadius: "999px",
          background: light ? "rgba(197, 223, 163, 0.14)" : "var(--primary-light)",
          border: light
            ? "1px solid rgba(197, 223, 163, 0.25)"
            : "1px solid rgba(44, 110, 73, 0.16)",
        }}
      >
        {eyebrow}
      </span>
      <h2>{title}</h2>
      <div
        style={{
          width: "54px",
          height: "3px",
          borderRadius: "999px",
          background: light
            ? "linear-gradient(90deg, #c5dfa3, #f59e0b)"
            : "linear-gradient(90deg, var(--primary-leaf), var(--accent-gold))",
          margin: isLeft ? "0 0 18px" : "0 auto 18px",
        }}
      />
      {text && <p>{text}</p>}
    </motion.div>
  );
}
