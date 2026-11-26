"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FAQS_DATA } from "@/app/data/farmData";
import { ChevronDown, HelpCircle } from "lucide-react";

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="faq-list">
      {FAQS_DATA.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.05 }}
            className={`faq-item ${isOpen ? "active" : ""}`}
            key={idx}
          >
            <button
              type="button"
              className="faq-question"
              onClick={() => toggle(idx)}
              aria-expanded={isOpen}
            >
              <span style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <HelpCircle
                  size={18}
                  color={isOpen ? "var(--accent-gold)" : "var(--primary-leaf)"}
                  style={{ flexShrink: 0 }}
                />
                {faq.q}
              </span>
              <ChevronDown
                size={20}
                style={{
                  transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.25s ease",
                  color: isOpen ? "var(--primary-deep)" : "var(--text-muted)",
                  flexShrink: 0,
                }}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  style={{ overflow: "hidden" }}
                >
                  <div className="faq-answer">{faq.a}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}
