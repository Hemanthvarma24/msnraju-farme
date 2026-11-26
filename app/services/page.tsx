import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { PageHero3D, Scroll3DReveal } from "@/components/Scroll3DAnimations";

export default function ServicesPage() {
  const servicesList = [
    {
      num: "01",
      title: "Direct Doorstep Subscriptions",
      category: "FOR HOUSEHOLDS & APARTMENT COMMUNITIES",
      desc: "Enjoy regular morning drops of golden-yolk eggs and chilled pasture chicken on scheduled days (Tuesdays & Fridays) directly to your home.",
      features: [
        "Delivered before 7:30 AM in insulated boxes",
        "Flexible pause, resume, or change quantity anytime",
        "15% subscription discount over retail rates",
        "Zero delivery fees for orders over ₹500",
      ],
      ctaText: "Start Subscription",
      ctaHref: "/contact?service=subscription",
      image: "/images/pasture-harvest-eggs.jpg",
    },
    {
      num: "02",
      title: "HORECA & Commercial Kitchen Supply",
      category: "FOR RESTAURANTS, BAKERIES & HOTELS",
      desc: "Partner with Hyderabad's most trusted ethical poultry farm for consistent high-yield heritage country birds, whole carcasses, or custom chef cuts.",
      features: [
        "Daily morning delivery before commercial prep shifts",
        "Batch-wise FSSAI lab microbial test certificates",
        "Consistent sizing, fat trimming, and weight grading",
        "Dedicated account manager & 15-day credit billing",
      ],
      ctaText: "Inquire Wholesale Rates",
      ctaHref: "/contact?service=wholesale",
      image: "/images/cold-chain-delivery.jpg",
    },
    {
      num: "03",
      title: "Guided Farm Walks & Educational Tours",
      category: "FOR FAMILIES, CHILDREN & SCHOOL GROUPS",
      desc: "Step out of city noise and spend a refreshing weekend morning walking our green pastures, feeding hens, and collecting fresh eggs directly from nest boxes.",
      features: [
        "Saturday & Sunday morning sessions (8:00 AM – 11:00 AM)",
        "Guided poultry handling & natural farming walk",
        "Complimentary farm breakfast & herbal tea",
        "Take home your hand-collected egg basket",
      ],
      ctaText: "Book Farm Walk",
      ctaHref: "/contact?service=farm-visit",
      image: "/images/happy-hen-chicks-pasture.jpg",
    },
    {
      num: "04",
      title: "Aged Organic Poultry Compost Manure",
      category: "FOR ORCHARDS, NURSERIES & HOME GARDENERS",
      desc: "Transform your soil biology with fully fermented, weed-seed-free organic poultry compost high in bio-available Nitrogen, Phosphorus, and beneficial microbes.",
      features: [
        "Naturally aerated & composted for 90+ days",
        "Deodorized, fine-textured, and rich in humus",
        "Available in 25 kg bags and full truckload bulk orders",
        "Free soil application guide with every bulk shipment",
      ],
      ctaText: "Order Compost Bags",
      ctaHref: "/contact?service=compost",
      image: "/images/eco-egg-cartons.jpg",
    },
  ];

  return (
    <main>
      {/* 3D Parallax Page Hero */}
      <PageHero3D
        eyebrow={
          <span className="inline-flex items-center gap-2">
            <Sparkles size={13} /> TAILORED FARM SERVICES
          </span>
        }
        title="From our pastures to your kitchen,"
        highlight="restaurant, or community."
        description="Whether you want a regular weekly family egg drop, wholesale kitchen logistics, or a memorable family farm visit, MSN Farms provides dependable end-to-end care."
        bgImage="/images/farm-aerial-pasture.jpg"
        badge={{ label: "MORNING LOGISTICS", value: "4°C Cold-Chain Fleet" }}
      />

      {/* Services Breakdown */}
      <section className="section container">
        <SectionHeading
          eyebrow="COMPREHENSIVE SOLUTIONS"
          title="How We Serve Hyderabad Every Day"
          text="Explore our tailored programs for families, culinary professionals, and agriculture enthusiasts."
        />

        <div style={{ display: "flex", flexDirection: "column", gap: "44px" }}>
          {servicesList.map((srv, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <Scroll3DReveal key={srv.num} delay={idx * 0.06} hoverTilt>
                <div className={`service-row-grid ${isEven ? "reversed" : ""}`}>
                  {/* Content */}
                  <div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        marginBottom: "10px",
                      }}
                    >
                      <span
                        style={{
                          font: "italic 700 24px 'Playfair Display', serif",
                          color: "var(--primary-leaf)",
                        }}
                      >
                        {srv.num}
                      </span>
                      <span className="eyebrow" style={{ margin: 0 }}>
                        {srv.category}
                      </span>
                    </div>

                    <h2
                      style={{
                        font: "700 28px/1.2 'Playfair Display', serif",
                        color: "var(--primary-deep)",
                        marginBottom: "12px",
                      }}
                    >
                      {srv.title}
                    </h2>
                    <p
                      style={{
                        fontSize: "14.5px",
                        lineHeight: "1.8",
                        color: "var(--text-muted)",
                        marginBottom: "22px",
                      }}
                    >
                      {srv.desc}
                    </p>

                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr",
                        gap: "10px",
                        marginBottom: "28px",
                      }}
                    >
                      {srv.features.map((feat, i) => (
                        <div
                          key={i}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                            fontSize: "13px",
                            color: "var(--text-main)",
                          }}
                        >
                          <CheckCircle2
                            size={16}
                            color="var(--primary-leaf)"
                            style={{ flexShrink: 0 }}
                          />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>

                    <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                      <Link className="btn btn-primary" href={srv.ctaHref}>
                        {srv.ctaText} <ArrowRight size={15} />
                      </Link>
                      <a
                        href={`https://wa.me/919876543210?text=Hi%20MSN%20Farms%2C%20I%20would%20like%20to%20learn%20more%20about%20${encodeURIComponent(
                          srv.title
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-whatsapp"
                      >
                        <MessageCircle size={17} /> WhatsApp
                      </a>
                    </div>
                  </div>

                  {/* Photo */}
                  <div
                    className="service-photo-col"
                    style={{
                      borderRadius: "var(--radius-lg)",
                      overflow: "hidden",
                      height: "340px",
                      boxShadow: "var(--shadow-md)",
                    }}
                  >
                    <img
                      src={srv.image}
                      alt={srv.title}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      loading="lazy"
                    />
                  </div>
                </div>
              </Scroll3DReveal>
            );
          })}
        </div>
      </section>

      {/* CTA Band */}
      <section className="cta-band">
        <div className="container cta-inner">
          <div>
            <span className="eyebrow eyebrow-light">CUSTOM REQUIREMENTS</span>
            <h2>
              Have a bulk order or custom kitchen specification?
              <br />
              <em>Our operations team will prepare a tailored solution today.</em>
            </h2>
          </div>
          <div className="cta-buttons">
            <Link className="btn btn-primary" href="/contact">
              Contact Operations Team <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
