import Link from "next/link";
import {
  ArrowRight,
  Heart,
  Leaf,
  ShieldCheck,
  Award,
  Users,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { PageHero3D, Scroll3DReveal } from "@/components/Scroll3DAnimations";

const PILLARS = [
  {
    icon: Heart,
    title: "Compassionate Care",
    desc: "Animals living stress-free lives under the open sun produce fundamentally healthier, superior nutrition for human bodies.",
    image: "/images/happy-hen-chicks-pasture.jpg",
    alt: "Mother hen and chicks grazing naturally on pasture",
  },
  {
    icon: ShieldCheck,
    title: "Absolute Purity",
    desc: "Zero shortcuts. No synthetic antibiotics, arsenic feed tonics, or chemical tenderizers—ever. What you see is what you eat.",
    image: "/images/eco-egg-cartons.jpg",
    alt: "Absolute purity in egg harvest",
  },
  {
    icon: Leaf,
    title: "Regenerative Soil",
    desc: "Poultry roaming naturally fertilizes the soil. We compost all farm manure back into orchards, creating a zero-waste closed loop.",
    image: "/images/golden-yolk-closeup.jpg",
    alt: "Regenerative nutrition and golden yolks",
  },
  {
    icon: Users,
    title: "Community Trust",
    desc: "Our gates are always open. We welcome families, children, and chefs to see our coops and witness honest farming firsthand.",
    image: "/images/pasture-harvest-eggs.jpg",
    alt: "Community trust and open farm visits",
  },
];

const TEAM = [
  {
    role: "Founder & Master Grower",
    name: "Vikram Rao",
    bio: "An agricultural engineer by training, Vikram dedicated 12 years to perfecting pasture rotation protocols and organic grain blends.",
    image: "/images/pasture-harvest-eggs.jpg",
  },
  {
    role: "Chief Avian Veterinarian",
    name: "Dr. Suresh Reddy, MVSc",
    bio: "Oversees flock pathology, hygiene bio-security, and natural botanical herbal infusions to ensure 100% antibiotic-free vitality.",
    image: "/images/kadaknath-heritage.jpg",
  },
  {
    role: "Quality & Cold Chain Director",
    name: "Ananya Sharma",
    bio: "Guarantees that morning harvests reach customer doorsteps within temperature-controlled limits (2°C – 4°C) with zero delays.",
    image: "/images/cold-chain-delivery.jpg",
  },
];

export default function AboutPage() {
  return (
    <main>
      {/* 3D Parallax Page Hero */}
      <PageHero3D
        eyebrow={
          <span className="inline-flex items-center gap-2">
            <Sparkles size={13} /> A MISSION ROOTED IN HONEST FARMING
          </span>
        }
        title="Our story is about doing"
        highlight="things right from the ground up."
        description="Founded on the conviction that healthy animals living under open skies produce food of unmatched flavor, nutrition, and safety."
        bgImage="/images/farm-aerial-pasture.jpg"
        badge={{ label: "TELANGANA SANCTUARY", value: "35 Acres · Est. 2018" }}
      />

      {/* Split Story Section */}
      <section className="section container">
        <div className="split-feature-grid">
          <Scroll3DReveal>
            <div style={{ position: "relative" }}>
              <div
                style={{
                  borderRadius: "var(--radius-xl)",
                  overflow: "hidden",
                  height: "440px",
                  boxShadow: "var(--shadow-lg)",
                  border: "4px solid #fff",
                }}
              >
                <img
                  src="/images/pasture-harvest-eggs.jpg"
                  alt="Farmer holding fresh egg basket at MSN Farms"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>

              <div
                style={{
                  position: "absolute",
                  bottom: "-24px",
                  right: "-16px",
                  background: "#fff",
                  borderRadius: "var(--radius-md)",
                  padding: "18px 22px",
                  boxShadow: "var(--shadow-md)",
                  border: "1px solid var(--border-light)",
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                }}
              >
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "12px",
                    background: "var(--primary-light)",
                    color: "var(--primary-leaf)",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <Award size={24} />
                </div>
                <div>
                  <b style={{ display: "block", fontSize: "16px", color: "var(--primary-deep)" }}>
                    EST. 2018
                  </b>
                  <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                    8+ Years of Ethical Care
                  </span>
                </div>
              </div>
            </div>
          </Scroll3DReveal>

          <Scroll3DReveal delay={0.1}>
            <div>
              <span className="eyebrow">WHO WE ARE</span>
              <h2
                style={{
                  font: "700 clamp(32px, 3.8vw, 44px)/1.2 'Playfair Display', serif",
                  color: "var(--primary-deep)",
                  margin: "10px 0 18px",
                }}
              >
                More than poultry.<br />
                <em style={{ color: "var(--primary-leaf)", fontStyle: "italic" }}>
                  A promise of pure wellbeing.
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
                MSN Farms was born just outside Hyderabad when our founders realized that
                commercial supermarket chicken was saturated with preventive antibiotics, synthetic
                pigments, and stress hormones from cramped battery cages.
              </p>
              <p
                style={{
                  fontSize: "15px",
                  lineHeight: "1.8",
                  color: "var(--text-muted)",
                  marginBottom: "24px",
                }}
              >
                We built an alternative: a peaceful 35-acre sanctuary where chickens roam on
                chemical-free pastures, enjoy natural dust-baths, feed on diverse grains and
                botanical herbs, and live with dignity.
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
                  <CheckCircle2 size={18} color="var(--primary-leaf)" /> 35-Acre Pasture Roaming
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
                  <CheckCircle2 size={18} color="var(--primary-leaf)" /> Zero Growth Hormones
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
                  <CheckCircle2 size={18} color="var(--primary-leaf)" /> Daily Veterinary Oversight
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
                  <CheckCircle2 size={18} color="var(--primary-leaf)" /> 100% Bio-Pulp Packaging
                </div>
              </div>

              <Link className="btn btn-dark" href="/contact">
                Schedule a Farm Tour <ArrowRight size={16} />
              </Link>
            </div>
          </Scroll3DReveal>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="section" style={{ background: "var(--cream-bg)" }}>
        <div className="container">
          <SectionHeading
            eyebrow="OUR FOUNDING PRINCIPLES"
            title="The 4 Pillars That Guide Every Sunrise"
            text="How our philosophy of respect for the land and animals shapes everything from feed to delivery."
          />

          <div className="pillars-4-grid">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Scroll3DReveal key={pillar.title} delay={idx * 0.08} hoverTilt>
                  <div
                    style={{
                      background: "#fff",
                      borderRadius: "var(--radius-lg)",
                      boxShadow: "var(--shadow-sm)",
                      border: "1px solid var(--cream-border)",
                      overflow: "hidden",
                      display: "flex",
                      flexDirection: "column",
                      height: "100%",
                    }}
                  >
                    <div style={{ height: "160px", overflow: "hidden" }}>
                      <img
                        src={pillar.image}
                        alt={pillar.alt}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    </div>
                    <div style={{ padding: "26px 22px", flexGrow: 1 }}>
                      <div
                        style={{
                          width: "44px",
                          height: "44px",
                          borderRadius: "12px",
                          background: "var(--primary-light)",
                          color: "var(--primary-leaf)",
                          display: "grid",
                          placeItems: "center",
                          marginBottom: "14px",
                          marginTop: "-42px",
                          position: "relative",
                          zIndex: 2,
                          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                          border: "2px solid #fff",
                        }}
                      >
                        <Icon size={22} />
                      </div>
                      <h3
                        style={{
                          font: "700 19px 'Playfair Display', serif",
                          marginBottom: "8px",
                          color: "var(--primary-deep)",
                        }}
                      >
                        {pillar.title}
                      </h3>
                      <p style={{ fontSize: "13px", lineHeight: "1.7", color: "var(--text-muted)" }}>
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                </Scroll3DReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Farm Leadership & Veterinary Team */}
      <section className="section container">
        <SectionHeading
          eyebrow="PEOPLE BEHIND THE HARVEST"
          title="Meet Our Farmers & Veterinarians"
          text="A dedicated crew of animal welfare advocates, poultry scientists, and master handlers."
        />

        <div className="team-3-grid">
          {TEAM.map((member, idx) => (
            <Scroll3DReveal key={member.name} delay={idx * 0.1} hoverTilt>
              <div
                style={{
                  background: "#fff",
                  borderRadius: "var(--radius-lg)",
                  overflow: "hidden",
                  border: "1px solid var(--border-light)",
                  boxShadow: "var(--shadow-sm)",
                  height: "100%",
                }}
              >
                <div style={{ height: "240px", overflow: "hidden" }}>
                  <img
                    src={member.image}
                    alt={`${member.name} - ${member.role}`}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div style={{ padding: "24px" }}>
                  <span
                    style={{
                      fontSize: "11px",
                      fontWeight: "700",
                      color: "var(--accent-gold)",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                    }}
                  >
                    {member.role}
                  </span>
                  <h3
                    style={{
                      font: "700 20px 'Playfair Display', serif",
                      margin: "6px 0 8px",
                      color: "var(--primary-deep)",
                    }}
                  >
                    {member.name}
                  </h3>
                  <p style={{ fontSize: "13px", lineHeight: "1.7", color: "var(--text-muted)" }}>
                    {member.bio}
                  </p>
                </div>
              </div>
            </Scroll3DReveal>
          ))}
        </div>
      </section>

      {/* CTA Band */}
      <section className="cta-band">
        <div className="container cta-inner">
          <div>
            <span className="eyebrow eyebrow-light">EXPERIENCE THE FARM DIRECT</span>
            <h2>
              Want to see our pastures with your own eyes?
              <br />
              <em>Join our weekend morning farm walks.</em>
            </h2>
          </div>
          <Link className="btn btn-primary" href="/contact">
            Reserve Your Visit Slot <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
