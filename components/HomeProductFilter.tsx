"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { PRODUCTS_DATA } from "@/app/data/farmData";
import { MessageCircle, ArrowRight, ShieldCheck, Star } from "lucide-react";

export default function HomeProductFilter() {
  const [selectedCat, setSelectedCat] = useState<string>("all");

  const categories = [
    { id: "all", label: "All Harvests" },
    { id: "eggs", label: "Farm-Fresh Eggs" },
    { id: "poultry", label: "Pasture Chicken" },
    { id: "essentials", label: "Farm Essentials" },
    { id: "bulk", label: "B2B & Bulk" },
  ];

  const filteredProducts =
    selectedCat === "all"
      ? PRODUCTS_DATA
      : PRODUCTS_DATA.filter((p) => p.category === selectedCat);

  return (
    <div>
      {/* Filter Tabs */}
      <div className="filter-tabs">
        {categories.map((c) => (
          <button
            key={c.id}
            type="button"
            className={`filter-tab ${selectedCat === c.id ? "active" : ""}`}
            onClick={() => setSelectedCat(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="product-grid-enhanced" style={{ perspective: "1200px" }}>
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((prod, idx) => {
            const waMessage = encodeURIComponent(
              `Hi MSN Farms! I would like to order "${prod.name}" (${prod.price} / ${prod.unit}). Please confirm availability.`
            );

            return (
              <motion.article
                layout
                key={prod.id}
                initial={{ opacity: 0, y: 28, rotateX: 10, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                viewport={{ once: true, amount: 0.12 }}
                whileHover={{ y: -8, rotateX: 2, rotateY: -2 }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformStyle: "preserve-3d" }}
                className="product-card-enhanced"
              >
              <div className="product-img-box">
                <img
                  src={prod.image}
                  alt={prod.name}
                  loading="lazy"
                />
                <span className="product-badge-tag">{prod.tag}</span>
                {prod.organic && (
                  <span className="product-badge-organic">
                    <ShieldCheck size={12} /> 100% Natural
                  </span>
                )}
              </div>

              <div className="product-content">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                  <span className="product-category">{prod.category}</span>
                  <div style={{ display: "flex", alignItems: "center", gap: "3px", color: "#f59e0b", fontSize: "12px", fontWeight: "700" }}>
                    <Star size={13} fill="#f59e0b" />
                    <span>{prod.rating.toFixed(1)}</span>
                  </div>
                </div>

                <h3>{prod.name}</h3>
                <p>{prod.description}</p>

                {/* Specs / Tags */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "16px" }}>
                  {prod.specs.slice(0, 2).map((spec, i) => (
                    <span
                      key={i}
                      style={{
                        fontSize: "11px",
                        background: "var(--cream-bg)",
                        color: "var(--text-muted)",
                        padding: "3px 8px",
                        borderRadius: "10px",
                        border: "1px solid var(--cream-border)",
                      }}
                    >
                      ✓ {spec}
                    </span>
                  ))}
                </div>

                <div className="product-meta-row">
                  <div className="product-price">
                    {prod.price}{" "}
                    <span>/ {prod.unit}</span>
                  </div>
                  <span className="product-unit">Harvested Daily</span>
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
                    title="Order directly on WhatsApp"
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

      <div style={{ textAlign: "center", marginTop: "45px" }}>
        <Link href="/products" className="btn btn-dark">
          Explore Complete Product Catalog <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
