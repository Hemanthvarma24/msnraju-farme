"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calculator, MessageCircle, Sparkles, Check } from "lucide-react";

export default function FreshnessCalculator() {
  const [familySize, setFamilySize] = useState<number>(4);
  const [eggDozens, setEggDozens] = useState<number>(2);
  const [chickenKg, setChickenKg] = useState<number>(2);

  // Calculations
  const eggCost = eggDozens * 170;
  const chickenCost = chickenKg * 350;
  const weeklyTotal = eggCost + chickenCost;
  const monthlyTotal = weeklyTotal * 4;
  const estimatedSavings = Math.round(monthlyTotal * 0.15); // 15% bulk savings compared to retail gourmet

  const orderMessage = encodeURIComponent(
    `Hi MSN Farms, I used your Freshness Calculator! I'd like to subscribe to a weekly delivery for ${familySize} people: ${eggDozens} dozen eggs & ${chickenKg} kg chicken (Estimated ₹${weeklyTotal}/week). Please share delivery schedule.`
  );

  return (
    <div className="calc-box">
      <div className="calc-form">
        <div>
          <span className="eyebrow eyebrow-light" style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
            <Calculator size={14} /> SMART SUBSCRIPTION ESTIMATOR
          </span>
          <h2 style={{ font: "700 28px 'Playfair Display', serif", color: "#fff", marginTop: "6px" }}>
            Calculate Your Weekly Farm Basket
          </h2>
          <p style={{ color: "#d1ded7", fontSize: "14px", marginTop: "6px" }}>
            Select your household preferences to receive freshly harvested eggs and tender poultry every Tuesday & Friday.
          </p>
        </div>

        {/* Family Size */}
        <div className="calc-group">
          <label>1. Household / Family Size:</label>
          <div className="calc-options">
            {[
              { val: 2, label: "1-2 People (Compact)" },
              { val: 4, label: "3-4 People (Standard)" },
              { val: 6, label: "5+ People (Family Pack)" },
            ].map((item) => (
              <button
                key={item.val}
                type="button"
                className={`calc-opt-btn ${familySize === item.val ? "active" : ""}`}
                onClick={() => setFamilySize(item.val)}
              >
                {familySize === item.val && <Check size={14} style={{ display: "inline", marginRight: "4px" }} />}
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Eggs needed */}
        <div className="calc-group">
          <label>2. Weekly Egg Quantity:</label>
          <div className="calc-options">
            {[
              { val: 1, label: "1 Dozen (12 Eggs)" },
              { val: 2, label: "2 Dozens (24 Eggs)" },
              { val: 3, label: "3 Dozens (36 Eggs)" },
              { val: 4, label: "4 Dozens (48 Eggs)" },
            ].map((item) => (
              <button
                key={item.val}
                type="button"
                className={`calc-opt-btn ${eggDozens === item.val ? "active" : ""}`}
                onClick={() => setEggDozens(item.val)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Chicken needed */}
        <div className="calc-group">
          <label>3. Weekly Poultry Meat:</label>
          <div className="calc-options">
            {[
              { val: 0, label: "Eggs Only (0 kg)" },
              { val: 1, label: "1 kg Whole/Curry Cut" },
              { val: 2, label: "2 kg Country Chicken" },
              { val: 3, label: "3+ kg Family Cuts" },
            ].map((item) => (
              <button
                key={item.val}
                type="button"
                className={`calc-opt-btn ${chickenKg === item.val ? "active" : ""}`}
                onClick={() => setChickenKg(item.val)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Result Card with Visual Basket Photos */}
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.25 }}
        className="calc-result-card"
      >
        {/* Visual Basket Image Preview */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: chickenKg > 0 ? "1fr 1fr" : "1fr",
            gap: "10px",
            marginBottom: "18px",
            borderRadius: "12px",
            overflow: "hidden",
            height: "120px",
          }}
        >
          <div style={{ position: "relative", height: "100%", overflow: "hidden" }}>
            <img
              src="/images/pasture-harvest-eggs.jpg"
              alt="Fresh eggs basket"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
            <span
              style={{
                position: "absolute",
                bottom: "6px",
                left: "6px",
                background: "rgba(14, 36, 23, 0.85)",
                color: "#c5dfa3",
                padding: "2px 8px",
                borderRadius: "10px",
                fontSize: "10px",
                fontWeight: "700",
              }}
            >
              {eggDozens * 12} Desi Eggs
            </span>
          </div>

          {chickenKg > 0 && (
            <div style={{ position: "relative", height: "100%", overflow: "hidden" }}>
              <img
                src="/images/fresh-chicken-cuts.jpg"
                alt="Pasture chicken cut"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <span
                style={{
                  position: "absolute",
                  bottom: "6px",
                  left: "6px",
                  background: "rgba(14, 36, 23, 0.85)",
                  color: "#c5dfa3",
                  padding: "2px 8px",
                  borderRadius: "10px",
                  fontSize: "10px",
                  fontWeight: "700",
                }}
              >
                {chickenKg} kg Fresh Chicken
              </span>
            </div>
          )}
        </div>

        <span className="calc-result-title">ESTIMATED WEEKLY BASKET</span>
        <motion.div
          key={weeklyTotal}
          initial={{ scale: 0.94, opacity: 0.6 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.25 }}
          className="calc-result-val"
        >
          ₹{weeklyTotal.toLocaleString()}{" "}
          <span style={{ fontSize: "16px", color: "var(--text-muted)", fontWeight: "500" }}>/ week</span>
        </motion.div>
        <div className="calc-savings">
          <Sparkles size={13} style={{ display: "inline", marginRight: "4px" }} />
          Save ~₹{estimatedSavings}/mo on farm subscription
        </div>

        <div
          style={{
            textAlign: "left",
            background: "var(--cream-bg)",
            padding: "14px",
            borderRadius: "12px",
            marginBottom: "18px",
            fontSize: "12.5px",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
            <span style={{ color: "var(--text-muted)" }}>Farm Country Eggs:</span>
            <b>{eggDozens} Dozen ({eggDozens * 12} eggs)</b>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
            <span style={{ color: "var(--text-muted)" }}>Pasture Chicken:</span>
            <b>{chickenKg > 0 ? `${chickenKg} kg fresh cut` : "None"}</b>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              borderTop: "1px dashed #d0d7cf",
              paddingTop: "6px",
              color: "var(--primary-leaf)",
              fontWeight: "700",
            }}
          >
            <span>Morning Doorstep Delivery:</span>
            <span>FREE</span>
          </div>
        </div>

        <a
          href={`https://wa.me/919876543210?text=${orderMessage}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-whatsapp"
          style={{ width: "100%", padding: "14px", fontSize: "14px" }}
        >
          <MessageCircle size={18} /> Confirm Plan on WhatsApp
        </a>
      </motion.div>
    </div>
  );
}
