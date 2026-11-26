import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  Leaf,
  MessageCircle,
  Phone,
  CheckCircle2,
  XCircle,
  Sparkles,
  Award,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import FreshnessCalculator from "@/components/FreshnessCalculator";
import HomeProductFilter from "@/components/HomeProductFilter";
import FaqAccordion from "@/components/FaqAccordion";
import {
  Hero3DCard,
  Pasture3DScrollStage,
  Scroll3DReveal,
} from "@/components/Scroll3DAnimations";
import { AnimatedCounter } from "@/components/ScrollAnimationEffects";
import {
  FARM_STATS,
  TESTIMONIALS_DATA,
  COMPARISON_DATA,
} from "@/app/data/farmData";

const JOURNEY_STEPS = [
  {
    step: "01",
    title: "Sunlit Pasture Foraging",
    desc: "From 5:30 AM to dusk, hens roam 35 acres of native grass, clover, and seeds—building natural immunity without pharmaceuticals.",
    image: "/images/hero-pasture-chickens.jpg",
    alt: "Free-range hens foraging on green pasture",
  },
  {
    step: "02",
    title: "Dawn Hand-Collection",
    desc: "Every egg is gathered by hand at first light from clean straw nest boxes, candled for shell strength, and graded within the hour.",
    image: "/images/pasture-harvest-eggs.jpg",
    alt: "Hand-collected brown eggs at dawn",
  },
  {
    step: "03",
    title: "Plastic-Free Bio Packing",
    desc: "Packed in breathable molded-pulp cartons and chilled bio-sleeves that lock in moisture and flavor without single-use plastic.",
    image: "/images/eco-egg-cartons.jpg",
    alt: "Biodegradable egg carton packaging",
  },
  {
    step: "04",
    title: "4°C Morning Doorstep",
    desc: "Dispatched in refrigerated vans before sunrise so your family's breakfast and Sunday curry start with peak farm vitality.",
    image: "/images/cold-chain-delivery.jpg",
    alt: "Cold-chain morning delivery",
  },
];

export default function Home() {
  return (
    <main>
      {/* 1. HERO SECTION */}
      <section className="hero-wrapper">
        <div
          className="hero-bg-media"
          style={{
            backgroundImage: `url('/images/hero-pasture-chickens.jpg')`,
          }}
        />
        <div className="hero-glow-1" />
        <div className="hero-glow-2" />

        <div className="container hero-grid">
          {/* Left Content */}
          <div>
            <div className="hero-badge-pill">
              <span className="pulse-dot" />
              <span>TELANGANA&apos;S PASTURE ESTATE · HARVESTED AT DAWN</span>
            </div>

            <h1 className="hero-title">
              True Pasture Poultry.
              <br />
              <em>Uncompromised</em> Purity.
            </h1>

            <p className="hero-lead">
              Slow-grown country chicken, heritage Kadaknath, and deep-amber desi eggs—raised
              on 35 sunlit acres with herbal grains, open-air foraging, and zero antibiotics or
              growth hormones.
            </p>

            <div className="hero-actions">
              <Link className="btn btn-primary" href="/products">
                Explore Fresh Harvests <ArrowRight size={17} />
              </Link>
              <a
                className="btn btn-whatsapp"
                href="https://wa.me/919876543210?text=Hi%20MSN%20Farms%2C%20I%20would%20like%20to%20order%20farm-fresh%20poultry%20and%20eggs"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={18} /> Quick WhatsApp Order
              </a>
              <Link className="btn btn-outline" href="/about">
                Our Farming Story
              </Link>
            </div>

            <div className="hero-trust-row">
              <div className="trust-item">
                <ShieldCheck size={18} />
                <span>Zero Antibiotic Residue</span>
              </div>
              <div className="trust-item">
                <Truck size={18} />
                <span>6:30 AM Cold-Chain</span>
              </div>
              <div className="trust-item">
                <Award size={18} />
                <span>FSSAI Certified</span>
              </div>
            </div>
          </div>

          {/* Right Interactive 3D Visual Card */}
          <Hero3DCard>
            <div className="hero-main-photo-wrap">
              <img
                src="/images/happy-hen-chicks-pasture.jpg"
                alt="Mother hen with yellow chicks foraging on green pasture at MSN Farms"
              />
            </div>

            <div
              className="floating-badge badge-top-right"
              style={{ transform: "translateZ(40px)" }}
            >
              <div className="badge-icon gold">★</div>
              <div className="badge-text">
                <b>4.9 / 5.0 Rating</b>
                <span>Trusted by 15,000+ families</span>
              </div>
            </div>

            <div
              className="floating-badge badge-bottom-left"
              style={{ transform: "translateZ(40px)" }}
            >
              <div className="badge-icon green">
                <Leaf size={20} />
              </div>
              <div className="badge-text">
                <b>100% Free-Range</b>
                <span>35 Acres open green pasture</span>
              </div>
            </div>
          </Hero3DCard>
        </div>
      </section>

      {/* 2. 3D SCROLL-DRIVEN PASTURE SHOWCASE */}
      <Pasture3DScrollStage />

      {/* 3. HERITAGE & PURPOSE SPLIT SECTION */}
      <section className="section container">
        <div className="split-feature-grid">
          {/* Overlapping Image Collage */}
          <Scroll3DReveal>
            <div style={{ position: "relative" }}>
              <div
                style={{
                  borderRadius: "var(--radius-xl)",
                  overflow: "hidden",
                  height: "460px",
                  boxShadow: "var(--shadow-lg)",
                  border: "4px solid #fff",
                }}
              >
                <img
                  src="/images/farm-aerial-pasture.jpg"
                  alt="Aerial panoramic view of 35-acre MSN Farms pasture sanctuary"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>

              {/* Overlapping Egg Basket Photo */}
              <div
                style={{
                  position: "absolute",
                  bottom: "-24px",
                  right: "-16px",
                  width: "215px",
                  height: "165px",
                  borderRadius: "var(--radius-lg)",
                  overflow: "hidden",
                  boxShadow: "0 18px 40px rgba(0,0,0,0.25)",
                  border: "4px solid #fff",
                }}
              >
                <img
                  src="/images/eco-egg-cartons.jpg"
                  alt="Fresh eggs in biodegradable cartons"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <span
                  style={{
                    position: "absolute",
                    bottom: "8px",
                    left: "8px",
                    background: "rgba(14, 36, 23, 0.9)",
                    color: "#c5dfa3",
                    padding: "3px 8px",
                    borderRadius: "10px",
                    fontSize: "10px",
                    fontWeight: "700",
                  }}
                >
                  Collected Today at 6 AM
                </span>
              </div>

              {/* Floating purpose caption badge */}
              <div
                style={{
                  position: "absolute",
                  top: "26px",
                  left: "-14px",
                  background: "rgba(255, 255, 255, 0.95)",
                  padding: "14px 18px",
                  borderRadius: "14px",
                  boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid var(--border-light)",
                }}
              >
                <span
                  style={{
                    fontSize: "10px",
                    fontWeight: "800",
                    color: "var(--primary-leaf)",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                  }}
                >
                  THE GOLDEN YOLK STANDARD
                </span>
                <p
                  style={{
                    font: "italic 600 15px 'Playfair Display', serif",
                    color: "var(--primary-deep)",
                    marginTop: "2px",
                  }}
                >
                  Rich in natural carotenoids.
                </p>
              </div>
            </div>
          </Scroll3DReveal>

          {/* Copy Side */}
          <Scroll3DReveal delay={0.1}>
            <div>
              <span className="eyebrow">WHY PASTURE-RAISED MATTERS</span>
              <h2
                style={{
                  font: "700 clamp(32px, 3.8vw, 44px)/1.2 'Playfair Display', serif",
                  color: "var(--primary-deep)",
                  margin: "10px 0 18px",
                }}
              >
                Rooted in soil.<br />
                <em style={{ color: "var(--primary-leaf)", fontStyle: "italic" }}>
                  Raised without shortcuts.
                </em>
              </h2>
              <p
                style={{
                  fontSize: "15px",
                  lineHeight: "1.8",
                  color: "var(--text-muted)",
                  marginBottom: "16px",
                }}
              >
                Commercial poultry is engineered for speed—42 days in dim, crowded sheds. At MSN
                Farms, our country birds grow at nature&apos;s pace over 120 to 180 days, foraging on
                native grasses, marigold petals, and herbal neem &amp; turmeric blends.
              </p>
              <p
                style={{
                  fontSize: "15px",
                  lineHeight: "1.8",
                  color: "var(--text-muted)",
                  marginBottom: "24px",
                }}
              >
                The result is unmistakable in your kitchen: tall, deep-amber yolks packed with
                Omega-3s, and firm, collagen-rich chicken that simmers into restorative broths
                and unforgettable curries.
              </p>

              <div className="split-highlights-grid">
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "13.5px",
                    fontWeight: "700",
                    color: "var(--primary-deep)",
                  }}
                >
                  <CheckCircle2 size={18} color="var(--primary-leaf)" /> 3× Higher Omega-3 Profile
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "13.5px",
                    fontWeight: "700",
                    color: "var(--primary-deep)",
                  }}
                >
                  <CheckCircle2 size={18} color="var(--primary-leaf)" /> Herbal Immunity Care
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "13.5px",
                    fontWeight: "700",
                    color: "var(--primary-deep)",
                  }}
                >
                  <CheckCircle2 size={18} color="var(--primary-leaf)" /> Plastic-Free Bio Cartons
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "13.5px",
                    fontWeight: "700",
                    color: "var(--primary-deep)",
                  }}
                >
                  <CheckCircle2 size={18} color="var(--primary-leaf)" /> Hyderabad Dawn Delivery
                </div>
              </div>

              <Link className="btn btn-dark" href="/about">
                Explore Our Farm Ethos <ArrowRight size={16} />
              </Link>
            </div>
          </Scroll3DReveal>
        </div>
      </section>

      {/* 4. FARM IMPACT STATS BANNER */}
      <section className="stats-banner">
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 20% 50%, rgba(197, 223, 163, 0.1) 0%, transparent 45%), radial-gradient(circle at 80% 50%, rgba(217, 119, 6, 0.1) 0%, transparent 45%)",
            pointerEvents: "none",
          }}
        />
        <div className="container stats-grid" style={{ position: "relative", zIndex: 2 }}>
          <Scroll3DReveal delay={0} hoverTilt>
            <div className="stat-box">
              <div className="stat-number">
                <AnimatedCounter to={15000} suffix="+" />
              </div>
              <div className="stat-label">Happy Local Families</div>
            </div>
          </Scroll3DReveal>

          <Scroll3DReveal delay={0.08} hoverTilt>
            <div className="stat-box">
              <div className="stat-number">
                <AnimatedCounter to={100} suffix="%" />
              </div>
              <div className="stat-label">Antibiotic &amp; Hormone-Free</div>
            </div>
          </Scroll3DReveal>

          <Scroll3DReveal delay={0.16} hoverTilt>
            <div className="stat-box">
              <div className="stat-number">4.9 ★</div>
              <div className="stat-label">Average Customer Rating</div>
            </div>
          </Scroll3DReveal>

          <Scroll3DReveal delay={0.24} hoverTilt>
            <div className="stat-box">
              <div className="stat-number">
                <AnimatedCounter to={35} suffix=" Acres" />
              </div>
              <div className="stat-label">Pasture Roaming Space</div>
            </div>
          </Scroll3DReveal>
        </div>
      </section>

      {/* 5. FEATURED PRODUCTS SHOWCASE */}
      <section className="section products-section">
        <div className="container">
          <SectionHeading
            eyebrow="FRESH FROM THE MORNING HARVEST"
            title="Real Farm Nutrition, Without Compromise"
            text="Gathered and prepared daily with uncompromising standards of hygiene, ethical treatment, and peak freshness."
          />

          <HomeProductFilter />
        </div>
      </section>

      {/* 6. INTERACTIVE FRESHNESS CALCULATOR */}
      <section className="section calc-section">
        <div className="container">
          <Scroll3DReveal>
            <FreshnessCalculator />
          </Scroll3DReveal>
        </div>
      </section>

      {/* 7. 3D SCROLL FARM JOURNEY */}
      <section className="section journey-section">
        <div className="container">
          <SectionHeading
            eyebrow="DAWN TO DOORSTEP"
            title="From Open Pasture to Your Kitchen in 24 Hours"
            text="Every egg and tender cut follows a traceable, chilled, zero-chemical path from our Telangana estate to your table."
          />

          <div className="journey-grid">
            {JOURNEY_STEPS.map((item, idx) => (
              <Scroll3DReveal key={item.step} delay={idx * 0.1} hoverTilt>
                <div className="journey-card" style={{ height: "100%" }}>
                  <div className="journey-img">
                    <img src={item.image} alt={item.alt} loading="lazy" />
                    <span className="journey-step-num">{item.step}</span>
                  </div>
                  <div className="journey-body">
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </div>
              </Scroll3DReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. TRANSPARENT COMPARISON MATRIX */}
      <section className="section comparison-section">
        <div className="container">
          <SectionHeading
            eyebrow="THE TRANSPARENT DIFFERENCE"
            title="MSN Farms vs Commercial Supermarket Poultry"
            text="See why doctors, chefs, and thousands of Hyderabad families have left industrial poultry behind."
          />

          <Scroll3DReveal>
            <div className="comparison-table-wrap">
              <table className="comparison-table">
                <thead>
                  <tr>
                    <th style={{ width: "25%" }}>Comparison Factor</th>
                    <th className="highlight-col" style={{ width: "38%" }}>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                        <Sparkles size={16} /> MSN Farms
                      </span>
                    </th>
                    <th style={{ width: "37%", color: "var(--text-muted)" }}>
                      Commercial Factory Farm
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_DATA.map((row, idx) => (
                    <tr key={idx}>
                      <td style={{ fontWeight: "700", color: "var(--primary-deep)" }}>
                        {row.feature}
                      </td>
                      <td className="highlight-col">
                        <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          <CheckCircle2
                            size={16}
                            color="var(--primary-leaf)"
                            style={{ flexShrink: 0 }}
                          />
                          {row.msn}
                        </span>
                      </td>
                      <td>
                        <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          <XCircle
                            size={16}
                            color="#dc2626"
                            style={{ flexShrink: 0, opacity: 0.8 }}
                          />
                          {row.industrial}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Scroll3DReveal>
        </div>
      </section>

      {/* 9. TESTIMONIALS & REVIEWS */}
      <section className="section testimonials-section">
        <div className="container">
          <SectionHeading
            eyebrow="FAMILY & CHEF EXPERIENCES"
            title="Trusted by Doctors, Chefs & Home Cooks"
            text="Genuine stories from Hyderabad families and culinary professionals who cook with MSN Farms every week."
          />

          <div className="testimonials-grid">
            {TESTIMONIALS_DATA.map((item, idx) => (
              <Scroll3DReveal key={item.id} delay={idx * 0.1} hoverTilt>
                <div className="testimonial-card" style={{ height: "100%" }}>
                  <div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "14px",
                      }}
                    >
                      <div className="testimonial-stars" style={{ marginBottom: 0 }}>
                        {"★★★★★".slice(0, item.rating)}
                      </div>
                      <span
                        style={{
                          fontSize: "10px",
                          fontWeight: "700",
                          color: "var(--primary-leaf)",
                          background: "var(--primary-light)",
                          padding: "3px 10px",
                          borderRadius: "999px",
                          letterSpacing: "0.06em",
                          textTransform: "uppercase",
                        }}
                      >
                        Verified
                      </span>
                    </div>
                    <p className="testimonial-quote">&ldquo;{item.quote}&rdquo;</p>
                  </div>

                  <div className="testimonial-author">
                    <img
                      src={item.avatar}
                      alt={item.name}
                      className="author-avatar"
                      loading="lazy"
                    />
                    <div className="author-info">
                      <b>{item.name}</b>
                      <span>{item.role}</span>
                    </div>
                  </div>
                </div>
              </Scroll3DReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FAQ ACCORDION */}
      <section className="section faq-section">
        <div className="container">
          <SectionHeading
            eyebrow="GOT QUESTIONS?"
            title="Frequently Asked Questions"
            text="Everything you need to know about our pasture practices, morning delivery slots, and farm tours."
          />

          <FaqAccordion />
        </div>
      </section>

      {/* 11. HIGH CONVERSION CTA BAND */}
      <section
        className="cta-band"
        style={{
          position: "relative",
          backgroundImage: `linear-gradient(135deg, rgba(14, 36, 23, 0.94) 0%, rgba(27, 77, 50, 0.88) 100%), url('/images/hero-pasture-chickens.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container cta-inner">
          <div style={{ maxWidth: "600px" }}>
            <span className="eyebrow eyebrow-light">READY TO TASTE TRUE FARM FRESHNESS?</span>
            <h2
              style={{
                font: "700 clamp(30px, 3.5vw, 44px)/1.2 'Playfair Display', serif",
                marginTop: "8px",
              }}
            >
              Pure food is one message away.
              <br />
              <em style={{ color: "var(--accent-lime)", fontStyle: "italic" }}>
                At your doorstep tomorrow at 7:00 AM.
              </em>
            </h2>
            <p style={{ color: "#dbe7df", fontSize: "15px", marginTop: "12px" }}>
              Order before 6:00 PM for next-morning chilled delivery across Hyderabad. 100%
              freshness guarantee.
            </p>
          </div>

          <div className="cta-buttons">
            <a
              href="https://wa.me/919876543210?text=Hi%20MSN%20Farms%2C%20I%20would%20like%20to%20order%20farm-fresh%20poultry%20and%20eggs"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
              style={{ padding: "16px 26px" }}
            >
              <MessageCircle size={18} /> Order on WhatsApp
            </a>
            <a
              href="tel:+919876543210"
              className="btn btn-outline"
              style={{ padding: "16px 26px" }}
            >
              <Phone size={17} /> Call +91 98765 43210
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
