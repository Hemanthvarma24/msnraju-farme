"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { PRODUCTS_DATA } from "@/app/data/farmData";
import SectionHeading from "@/components/SectionHeading";
import { PageHero3D, Scroll3DReveal } from "@/components/Scroll3DAnimations";
import {
  Search,
  MessageCircle,
  ArrowRight,
  ShieldCheck,
  Star,
  CheckCircle2,
  Package,
  Sparkles,
  Truck,
  RotateCcw,
} from "lucide-react";

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = [
    { id: "all", label: "All Products" },
    { id: "eggs", label: "Farm-Fresh Eggs" },
    { id: "poultry", label: "Pasture Chicken" },
    { id: "essentials", label: "Farm Essentials" },
    { id: "bulk", label: "B2B & Commercial" },
  ];

  const filteredProducts = PRODUCTS_DATA.filter((item) => {
    const matchesCategory =
      selectedCategory === "all" || item.category === selectedCategory;
    const matchesQuery =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tag.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <main>
      {/* 3D Parallax Page Hero */}
      <PageHero3D
        eyebrow={
          <span className="inline-flex items-center gap-2">
            <Sparkles size={13} /> PURE PASTURE-RAISED HARVESTS
          </span>
        }
        title="Wholesome products from"
        highlight="our pastures to your table."
        description="Experience authentic farm freshness. Free from antibiotics, hormones, and synthetic additives. Harvested daily at dawn and dispatched within hours."
        bgImage="/images/golden-yolk-closeup.jpg"
        badge={{ label: "DAWN HARVEST", value: "Delivered in 24 Hrs" }}
      />

      {/* Trust Guarantee Strip */}
      <section className="trust-strip">
        <div className="container trust-strip-grid">
          <div className="trust-strip-item">
            <div className="trust-icon-wrap">
              <ShieldCheck size={22} />
            </div>
            <div className="trust-strip-text">
              <b>100% Antibiotic-Free</b>
              <small>Certified zero chemical residue</small>
            </div>
          </div>
          <div className="trust-strip-item">
            <div className="trust-icon-wrap">
              <Truck size={22} />
            </div>
            <div className="trust-strip-text">
              <b>Delivered in 24 Hours</b>
              <small>Direct from morning farm harvest</small>
            </div>
          </div>
          <div className="trust-strip-item">
            <div className="trust-icon-wrap">
              <Package size={22} />
            </div>
            <div className="trust-strip-text">
              <b>Bio-Degradable Cartons</b>
              <small>Safe for food and eco-friendly</small>
            </div>
          </div>
          <div className="trust-strip-item">
            <div className="trust-icon-wrap">
              <RotateCcw size={22} />
            </div>
            <div className="trust-strip-text">
              <b>100% Freshness Guarantee</b>
              <small>Replace or refund if not satisfied</small>
            </div>
          </div>
        </div>
      </section>

      {/* Main Catalog Section */}
      <section className="section container">
        <SectionHeading
          eyebrow="OUR HARVEST CATALOG"
          title="Pasture-Raised Eggs, Chicken & Essentials"
          text="Select your desired items or order directly on WhatsApp for same-day or next-morning doorstep delivery across Hyderabad."
        />

        {/* Search & Filter Bar */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "16px",
            marginBottom: "38px",
          }}
        >
          <div className="filter-tabs" style={{ margin: 0, justifyContent: "flex-start" }}>
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`filter-tab ${selectedCategory === c.id ? "active" : ""}`}
                onClick={() => setSelectedCategory(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div style={{ position: "relative", minWidth: "260px", flexGrow: 0 }}>
            <Search
              size={16}
              style={{
                position: "absolute",
                left: "14px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "var(--text-light)",
              }}
            />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: "100%",
                padding: "10px 14px 10px 38px",
                borderRadius: "30px",
                border: "1.5px solid var(--border-light)",
                background: "#fafbfa",
                fontSize: "13px",
                outline: "none",
              }}
            />
          </div>
        </div>

        {/* 3D Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 0", color: "var(--text-muted)" }}>
            <p style={{ fontSize: "16px", fontWeight: "600" }}>
              No products match your search or filter.
            </p>
            <button
              className="btn btn-dark"
              style={{ marginTop: "14px" }}
              onClick={() => {
                setSelectedCategory("all");
                setSearchQuery("");
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="product-grid-enhanced" style={{ perspective: "1200px" }}>
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((prod, idx) => {
                const waMessage = encodeURIComponent(
                  `Hi MSN Farms! I would like to order "${prod.name}" (${prod.price} / ${prod.unit}). Please confirm delivery slot.`
                );

                return (
                  <motion.article
                    layout
                    key={prod.id}
                    initial={{ opacity: 0, y: 28, rotateX: 10, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    viewport={{ once: true, amount: 0.1 }}
                    whileHover={{ y: -8, rotateX: 2, rotateY: -2 }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.04,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{ transformStyle: "preserve-3d" }}
                    className="product-card-enhanced"
                  >
                    <div className="product-img-box">
                      <img src={prod.image} alt={prod.name} loading="lazy" />
                      <span className="product-badge-tag">{prod.tag}</span>
                      {prod.organic && (
                        <span className="product-badge-organic">
                          <ShieldCheck size={12} /> 100% Natural
                        </span>
                      )}
                    </div>

                    <div className="product-content">
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          marginBottom: "6px",
                        }}
                      >
                        <span className="product-category">{prod.category}</span>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "3px",
                            color: "#f59e0b",
                            fontSize: "12px",
                            fontWeight: "700",
                          }}
                        >
                          <Star size={13} fill="#f59e0b" />
                          <span>{prod.rating.toFixed(1)}</span>
                        </div>
                      </div>

                      <h3>{prod.name}</h3>
                      <p>{prod.description}</p>

                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "6px",
                          marginBottom: "18px",
                        }}
                      >
                        {prod.specs.map((spec, i) => (
                          <div
                            key={i}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "6px",
                              fontSize: "12px",
                              color: "var(--text-muted)",
                            }}
                          >
                            <CheckCircle2 size={13} color="var(--primary-leaf)" />
                            <span>{spec}</span>
                          </div>
                        ))}
                      </div>

                      <div className="product-meta-row">
                        <div className="product-price">
                          {prod.price} <span>/ {prod.unit}</span>
                        </div>
                        <span className="product-unit">Daily Harvest</span>
                      </div>

                      <div className="product-card-actions">
                        <Link
                          href={`/contact?product=${encodeURIComponent(prod.name)}`}
                          className="btn-card-order"
                        >
                          Enquire Order <ArrowRight size={14} />
                        </Link>
                        <a
                          href={`https://wa.me/919876543210?text=${waMessage}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-card-wa"
                          aria-label={`Order ${prod.name} on WhatsApp`}
                          title="Instant WhatsApp Order"
                        >
                          <MessageCircle size={18} />
                        </a>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>
        )}

        {/* Wholesale & Commercial Banner */}
        <Scroll3DReveal>
          <div className="b2b-banner-grid">
            <div
              style={{
                padding: "44px 40px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >
              <span className="eyebrow eyebrow-light">
                <Package size={14} /> B2B WHOLESALE &amp; RESTAURANT SUPPLY
              </span>
              <h2 style={{ font: "700 32px 'Playfair Display', serif", margin: "10px 0 14px" }}>
                Commercial &amp; Bulk Supply for Hyderabad Kitchens
              </h2>
              <p
                style={{
                  color: "#d1ded7",
                  fontSize: "14.5px",
                  lineHeight: "1.8",
                  marginBottom: "26px",
                }}
              >
                Are you a restaurant chef, cloud kitchen operator, baker, or retail grocer looking
                for dependable, high-yield antibiotic-free poultry and eggs? We provide scheduled
                early-morning deliveries with custom cut specifications.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <a
                  href="https://wa.me/919876543210?text=Hi%20MSN%20Farms%2C%20I%20am%20interested%20in%20B2B%20wholesale%20poultry%2Fegg%20supply"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  <MessageCircle size={18} /> Inquire B2B Pricing on WhatsApp
                </a>
                <Link href="/contact?type=wholesale" className="btn btn-outline">
                  Submit Commercial RFP <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div style={{ position: "relative", minHeight: "340px" }}>
              <img
                src="/images/cold-chain-delivery.jpg"
                alt="Cold-chain commercial poultry and egg dispatch"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: "20px",
                  right: "20px",
                  background: "rgba(14, 36, 23, 0.9)",
                  backdropFilter: "blur(8px)",
                  padding: "12px 18px",
                  borderRadius: "12px",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                }}
              >
                <b style={{ display: "block", fontSize: "13px", color: "#fff" }}>
                  Trusted by 40+ Top Kitchens
                </b>
                <span style={{ fontSize: "11px", color: "#c5dfa3" }}>
                  Daily 6:00 AM Cold-Chain Dispatch
                </span>
              </div>
            </div>
          </div>
        </Scroll3DReveal>
      </section>
    </main>
  );
}
